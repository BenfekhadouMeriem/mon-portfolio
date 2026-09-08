"""
Playwright/HTTP tests for Contact anti-spam, recipient (TO) configuration
and accessibility / keyboard navigation.

Run:
  python3 tests/contact-antispam.spec.py
"""
import asyncio
import json
import os
import signal
import subprocess
import sys
import urllib.request

from playwright.async_api import async_playwright

BASE = "http://localhost:8080"
API = "**/api/public/contact*"
ALT_PORT = 8099
ALT_TO = "custom-recipient@example.com"
FAILED = []


def check(name, cond, detail=""):
    print(f"  [{'PASS' if cond else 'FAIL'}] {name}" + (f" — {detail}" if detail and not cond else ""))
    if not cond:
        FAILED.append(name)


def post_json(url, payload):
    req = urllib.request.Request(
        url, data=json.dumps(payload).encode(), headers={"Content-Type": "application/json"}, method="POST"
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode() or "{}")


async def open_contact(browser, width=1280):
    ctx = await browser.new_context(viewport={"width": width, "height": 1800})
    page = await ctx.new_page()
    await page.goto(BASE, wait_until="networkidle")
    await page.evaluate("document.getElementById('contact')?.scrollIntoView()")
    await page.wait_for_selector("#cf-name")
    return ctx, page


async def fill_valid(page):
    await page.fill("#cf-name", "Meriem Test")
    await page.fill("#cf-email", "test@example.com")
    await page.fill("#cf-msg", "This is a test message long enough to pass validation.")


# ---------------------------------------------------------------- anti-spam
async def test_honeypot_client_block(browser):
    print("\n== Anti-spam: honeypot blocks submission (client) ==")
    ctx, page = await open_contact(browser)
    called = {"n": 0}
    await page.route(API, lambda route: (called.__setitem__("n", called["n"] + 1), route.abort()))
    await fill_valid(page)
    await page.fill("#cf-company", "spam-bot-inc")
    await page.wait_for_timeout(2200)  # clear the min-fill-time guard
    await page.click(".contact-submit")
    await page.wait_for_selector('[data-testid="contact-status"][data-http="blocked"]')
    banner = await page.text_content(".contact-banner--error")
    check("blocked state shown", "spam protection" in (banner or "").lower(), banner)
    check("no network request sent", called["n"] == 0, f"requests={called['n']}")
    hidden = await page.locator(".contact-honeypot").evaluate(
        "el => getComputedStyle(el).opacity === '0' && el.getAttribute('aria-hidden') === 'true'"
    )
    check("honeypot hidden from humans", hidden)
    tabindex = await page.get_attribute("#cf-company", "tabindex")
    check("honeypot skipped by keyboard", tabindex == "-1", f"tabindex={tabindex}")
    await ctx.close()


async def test_too_fast_client_block(browser):
    print("\n== Anti-spam: instant submit blocked ==")
    ctx, page = await open_contact(browser)
    await fill_valid(page)
    await page.evaluate("document.querySelector('.contact-submit').click()")
    await page.wait_for_selector('[data-testid="contact-status"][data-http="blocked"]')
    check("instant submit blocked", True)
    await ctx.close()


def test_server_spam_rejection():
    print("\n== Anti-spam: server rejects honeypot / too-fast ==")
    base_payload = {
        "name": "Bot Name",
        "email": "bot@example.com",
        "message": "A message that is definitely long enough to validate.",
    }
    status, data = post_json(f"{BASE}/api/public/contact", {**base_payload, "company": "evil corp", "elapsedMs": 9000})
    check("honeypot -> 422", status == 422, f"status={status} body={data}")
    check("honeypot reason", data.get("reason") == "honeypot", data)
    status, data = post_json(f"{BASE}/api/public/contact", {**base_payload, "company": "", "elapsedMs": 120})
    check("too fast -> 422", status == 422, f"status={status} body={data}")
    check("too_fast reason", data.get("reason") == "too_fast", data)


# --------------------------------------------------- recipient (TO) via env
async def test_recipient_env(browser):
    print(f"\n== Recipient TO configurable via CONTACT_TO_EMAIL (port {ALT_PORT}) ==")
    env = {**os.environ, "CONTACT_TO_EMAIL": ALT_TO, "RESEND_API_KEY": "re_test_dummy_key"}
    proc = subprocess.Popen(
        ["bun", "run", "dev", "--port", str(ALT_PORT), "--strictPort"],
        cwd=os.path.join(os.path.dirname(__file__), ".."),
        env=env,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        preexec_fn=os.setsid,
    )
    alt = f"http://localhost:{ALT_PORT}"
    try:
        ready = False
        for _ in range(90):
            try:
                urllib.request.urlopen(alt, timeout=2)
                ready = True
                break
            except Exception:
                await asyncio.sleep(1)
        check("alt dev server ready", ready)
        if not ready:
            return

        payload = {
            "name": "Env Test",
            "email": "sender@example.com",
            "message": "Checking that the recipient comes from the environment variable.",
            "company": "",
            "elapsedMs": 5000,
        }
        status, data = post_json(f"{alt}/api/public/contact?dry_run=1", payload)
        check("dry-run 200", status == 200, f"status={status} body={data}")
        check(f"TO = {ALT_TO}", data.get("to") == ALT_TO, f"to={data.get('to')}")

        # Default (no override) server still resolves the owner inbox.
        status, data = post_json(f"{BASE}/api/public/contact?dry_run=1", payload)
        check("default server dry-run 200", status == 200, f"status={status} body={data}")
        check(
            "default TO is owner inbox",
            (data.get("to") or "").endswith("@gmail.com"),
            f"to={data.get('to')}",
        )

        # UI status after a successful send against the env-configured server.
        ctx = await browser.new_context(viewport={"width": 1280, "height": 1800})
        page = await ctx.new_page()
        await page.goto(alt, wait_until="networkidle")
        await page.wait_for_selector("#cf-name")
        await page.route(
            API,
            lambda route: route.fulfill(
                status=200,
                content_type="application/json",
                body=json.dumps({"ok": True, "id": "env-test", "to": ALT_TO}),
            ),
        )
        await fill_valid(page)
        await page.wait_for_timeout(2200)
        await page.click(".contact-submit")
        await page.wait_for_selector('[data-testid="contact-status"][data-state="success"]')
        http = await page.get_attribute('[data-testid="contact-status"]', "data-http")
        check("UI success HTTP 200", http == "200", f"http={http}")
        await ctx.close()
    finally:
        os.killpg(os.getpgid(proc.pid), signal.SIGTERM)


# ------------------------------------------------------------ accessibility
async def test_aria_and_keyboard(browser):
    print("\n== Contact accessibility (ARIA + keyboard) ==")
    ctx, page = await open_contact(browser)

    polite = page.locator('[data-testid="contact-live-polite"]')
    assertive = page.locator('[data-testid="contact-live-assertive"]')
    check("polite region aria-live", await polite.get_attribute("aria-live") == "polite")
    check("polite region role=status", await polite.get_attribute("role") == "status")
    check("assertive region aria-live", await assertive.get_attribute("aria-live") == "assertive")
    check("assertive region role=alert", await assertive.get_attribute("role") == "alert")
    check("atomic announcements", await polite.get_attribute("aria-atomic") == "true")
    check("section labelled", await page.get_attribute("#contact", "aria-labelledby") == "contact-title")
    for f in ["#cf-name", "#cf-email", "#cf-msg"]:
        check(f"{f} aria-required", await page.get_attribute(f, "aria-required") == "true")
        check(f"{f} aria-invalid=false initially", await page.get_attribute(f, "aria-invalid") == "false")

    # Keyboard-only flow: name -> email -> message -> submit (honeypot skipped).
    await page.focus("#cf-name")
    await page.keyboard.type("Keyboard User")
    await page.keyboard.press("Tab")
    check("tab -> email", await page.evaluate("document.activeElement.id") == "cf-email")
    await page.keyboard.type("kb@example.com")
    await page.keyboard.press("Tab")
    check("tab -> message", await page.evaluate("document.activeElement.id") == "cf-msg")
    await page.keyboard.type("A keyboard driven message that is long enough.")
    await page.keyboard.press("Tab")
    check(
        "tab skips honeypot -> submit",
        await page.evaluate("document.activeElement.classList.contains('contact-submit')"),
        await page.evaluate("document.activeElement.outerHTML.slice(0,80)"),
    )
    outline = await page.evaluate(
        "getComputedStyle(document.activeElement).outlineStyle"
    )
    check("visible focus ring on submit", outline != "none", f"outline={outline}")

    await page.route(
        API,
        lambda route: route.fulfill(status=200, content_type="application/json", body='{"ok":true}'),
    )
    await page.wait_for_timeout(2200)
    await page.keyboard.press("Enter")
    await page.wait_for_selector('[data-testid="contact-status"][data-state="success"]')
    announced = await polite.text_content()
    check("success announced in live region", "has been sent" in (announced or ""), announced)
    check("aria-busy cleared", await page.get_attribute("form.contact-form", "aria-busy") == "false")

    # Invalid submit moves focus to the first offending field and flags it.
    await page.fill("#cf-name", "x")
    await page.fill("#cf-email", "bad")
    await page.fill("#cf-msg", "short")
    await page.wait_for_timeout(2200)  # clear the anti-spam min-fill guard
    await page.click(".contact-submit")
    await page.wait_for_selector("#cf-name-err")
    check("focus moved to first error", await page.evaluate("document.activeElement.id") == "cf-name")
    check("aria-invalid on name", await page.get_attribute("#cf-name", "aria-invalid") == "true")
    check(
        "error linked via aria-describedby",
        await page.get_attribute("#cf-name", "aria-describedby") == "cf-name-err",
    )
    await ctx.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        await test_honeypot_client_block(browser)
        await test_too_fast_client_block(browser)
        test_server_spam_rejection()
        await test_aria_and_keyboard(browser)
        await test_recipient_env(browser)
        await browser.close()
    print(f"\n{'-' * 40}\nFailed: {len(FAILED)}")
    for f in FAILED:
        print(f"  - {f}")
    sys.exit(0 if not FAILED else 1)


asyncio.run(main())
