"""
Playwright tests for the Contact form status handling.

Run:
  python3 tests/contact-form.spec.py

Validates:
- Client-side validation errors
- API error (route mocked with 502) -> error state + HTTP code shown
- Timeout (route never fulfilled) -> timeout state
- Success (route mocked with 200) -> success message + HTTP 200
- Attempt counter increments across submissions
"""
import asyncio
import sys
from playwright.async_api import async_playwright

BASE = "http://localhost:8080"
API = "**/api/public/contact"
FAILED = []


def check(name, cond, detail=""):
    status = "PASS" if cond else "FAIL"
    print(f"  [{status}] {name}" + (f" — {detail}" if detail and not cond else ""))
    if not cond:
        FAILED.append(name)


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


async def test_validation(browser):
    print("\n== Client-side validation ==")
    ctx, page = await open_contact(browser)
    await page.click(".contact-submit")
    await page.wait_for_selector(".contact-banner--error")
    errs = await page.locator(".contact-error").count()
    check("3 field errors shown", errs == 3, f"count={errs}")
    state = await page.get_attribute('[data-testid="contact-status"]', "data-state")
    check("status state=error", state == "error", f"state={state}")
    await ctx.close()


async def test_api_error(browser):
    print("\n== API error (502) ==")
    ctx, page = await open_contact(browser)
    await page.route(
        API,
        lambda route: route.fulfill(
            status=502,
            content_type="application/json",
            body='{"error":"Email provider error (403): domain not verified"}',
        ),
    )
    await fill_valid(page)
    await page.click(".contact-submit")
    await page.wait_for_selector('[data-testid="contact-status"][data-state="error"]')
    http = await page.get_attribute('[data-testid="contact-status"]', "data-http")
    attempts = await page.get_attribute('[data-testid="contact-status"]', "data-attempts")
    banner = await page.text_content(".contact-banner--error")
    check("HTTP code = 502", http == "502", f"http={http}")
    check("attempt counter = 1", attempts == "1", f"attempts={attempts}")
    check("provider error surfaced", "provider error" in (banner or "").lower(), banner)
    await ctx.close()


async def test_timeout(browser):
    print("\n== Timeout ==")
    ctx, page = await open_contact(browser)
    # Never fulfil the request so the 15s AbortController fires.
    await page.route(API, lambda route: None)
    await fill_valid(page)
    await page.click(".contact-submit")
    pending = await page.get_attribute('[data-testid="contact-status"]', "data-state")
    check("pending state while in-flight", pending == "pending", f"state={pending}")
    disabled = await page.locator(".contact-submit").is_disabled()
    check("submit disabled while pending", disabled)
    await page.wait_for_selector(
        '[data-testid="contact-status"][data-http="timeout"]', timeout=25000
    )
    banner = await page.text_content(".contact-banner--error")
    check("timeout message shown", "timed out" in (banner or "").lower(), banner)
    await ctx.close()


async def test_success_and_attempts(browser):
    print("\n== Success + attempt counter ==")
    ctx, page = await open_contact(browser)
    calls = {"n": 0}

    async def handler(route):
        calls["n"] += 1
        if calls["n"] == 1:
            await route.fulfill(
                status=500, content_type="application/json", body='{"error":"Network error"}'
            )
        else:
            await route.fulfill(
                status=200, content_type="application/json", body='{"ok":true,"id":"abc"}'
            )

    await page.route(API, handler)
    await fill_valid(page)
    await page.click(".contact-submit")
    await page.wait_for_selector('[data-testid="contact-status"][data-http="500"]')
    check("first attempt = 1", await page.get_attribute('[data-testid="contact-status"]', "data-attempts") == "1")

    await page.click(".contact-submit")
    await page.wait_for_selector('[data-testid="contact-status"][data-state="success"]')
    http = await page.get_attribute('[data-testid="contact-status"]', "data-http")
    attempts = await page.get_attribute('[data-testid="contact-status"]', "data-attempts")
    banner = await page.text_content(".contact-banner--success")
    check("HTTP 200 on success", http == "200", f"http={http}")
    check("attempt counter = 2", attempts == "2", f"attempts={attempts}")
    check("success message shown", "has been sent" in (banner or ""), banner)
    cleared = await page.input_value("#cf-name")
    check("form cleared after success", cleared == "", f"name={cleared!r}")
    await ctx.close()


async def test_mobile_parity(browser):
    print("\n== Mobile (375) parity ==")
    ctx, page = await open_contact(browser, width=375)
    await page.route(
        API,
        lambda route: route.fulfill(
            status=200, content_type="application/json", body='{"ok":true}'
        ),
    )
    await fill_valid(page)
    await page.click(".contact-submit")
    await page.wait_for_selector('[data-testid="contact-status"][data-state="success"]')
    visible = await page.locator(".contact-banner--success").is_visible()
    check("success banner visible on mobile", visible)
    overflow = await page.evaluate(
        "document.documentElement.scrollWidth - document.documentElement.clientWidth"
    )
    check("no horizontal overflow", overflow <= 1, f"overflow={overflow}px")
    await ctx.close()


async def test_skills_responsive(browser):
    print("\n== Skills grid columns (5/4/3/2) ==")
    expected = [(1400, 5), (1100, 5), (900, 4), (700, 3), (420, 2)]
    for w, cols in expected:
        ctx = await browser.new_context(viewport={"width": w, "height": 1200})
        page = await ctx.new_page()
        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".skills-container")
        n = await page.evaluate(
            "getComputedStyle(document.querySelector('.skills-container')).gridTemplateColumns.split(' ').length"
        )
        check(f"w={w}: {cols} columns", n == cols, f"got {n}")
        await ctx.close()


async def test_reduce_motion(browser):
    print("\n== Skills hover disabled with reduce-motion ==")
    ctx = await browser.new_context(viewport={"width": 1280, "height": 1200})
    page = await ctx.new_page()
    await page.goto(BASE, wait_until="networkidle")
    await page.wait_for_selector(".skill-tile")
    await page.evaluate("document.body.classList.add('reduce-motion')")
    tile = page.locator(".skill-tile").first
    await tile.hover()
    await page.wait_for_timeout(300)
    transform = await tile.evaluate("el => getComputedStyle(el).transform")
    icon_transform = await tile.evaluate(
        "el => getComputedStyle(el.querySelector('.skill-icon')).transform"
    )
    check("tile transform neutralized", transform in ("none", "matrix(1, 0, 0, 1, 0, 0)"), transform)
    check("icon transform neutralized", icon_transform in ("none", "matrix(1, 0, 0, 1, 0, 0)"), icon_transform)
    await ctx.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        await test_validation(browser)
        await test_api_error(browser)
        await test_success_and_attempts(browser)
        await test_timeout(browser)
        await test_mobile_parity(browser)
        await test_skills_responsive(browser)
        await test_reduce_motion(browser)
        await browser.close()
    print(f"\n{'-' * 40}\nFailed: {len(FAILED)}")
    for f in FAILED:
        print(f"  - {f}")
    sys.exit(0 if not FAILED else 1)


asyncio.run(main())
