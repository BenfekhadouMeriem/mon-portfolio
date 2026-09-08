"""
Playwright tests for the Hero "Portfolio (PDF)" download button.

Run:
  python3 tests/pdf-download.spec.py

Validates:
- The button generates a real, non-empty PDF file (%PDF header)
- Loading state + accessible live announcement while generating
- Responsive behaviour: visible and tappable at desktop / tablet / mobile widths
- No horizontal overflow introduced by the button
"""
import asyncio
import os
import sys
import tempfile

from playwright.async_api import async_playwright

BASE = "http://localhost:8080"
FAILED = []


def check(name, cond, detail=""):
    print(f"  [{'PASS' if cond else 'FAIL'}] {name}" + (f" — {detail}" if detail and not cond else ""))
    if not cond:
        FAILED.append(name)


async def open_page(browser, width):
    ctx = await browser.new_context(viewport={"width": width, "height": 1200}, accept_downloads=True)
    page = await ctx.new_page()
    await page.goto(BASE, wait_until="networkidle")
    await page.wait_for_selector('[data-testid="pdf-download"]')
    return ctx, page


async def test_generates_pdf(browser):
    print("\n== PDF button generates a file ==")
    ctx, page = await open_page(browser, 1280)
    btn = page.locator('[data-testid="pdf-download"]')
    check("button visible", await btn.is_visible())

    async with page.expect_download(timeout=30000) as dl_info:
        await btn.click()
    download = await dl_info.value
    name = download.suggested_filename
    check("filename is a pdf", name.endswith(".pdf"), name)
    target = os.path.join(tempfile.mkdtemp(), name)
    await download.save_as(target)
    size = os.path.getsize(target)
    with open(target, "rb") as f:
        header = f.read(5)
    check("file is non-empty", size > 2000, f"size={size} bytes")
    check("valid PDF header", header == b"%PDF-", f"header={header!r}")

    await page.wait_for_selector('[data-testid="pdf-download"][data-state="done"]', timeout=15000)
    announced = await page.text_content('[data-testid="pdf-status"]')
    check("download announced to screen readers", "downloaded" in (announced or "").lower(), announced)
    check("button re-enabled after download", not await btn.is_disabled())
    await ctx.close()


async def test_loading_state(browser):
    print("\n== Loading state while generating ==")
    ctx, page = await open_page(browser, 1280)
    btn = page.locator('[data-testid="pdf-download"]')
    await btn.click()
    # Either we catch the transient loading state or generation already finished.
    try:
        await page.wait_for_selector('[data-testid="pdf-download"][data-state="loading"]', timeout=1500)
        check("loading state exposed", True)
        check("aria-busy while loading", await btn.get_attribute("aria-busy") == "true")
    except Exception:
        state = await btn.get_attribute("data-state")
        check("state advanced past idle", state in ("loading", "done"), f"state={state}")
    await page.wait_for_selector('[data-testid="pdf-download"][data-state="done"]', timeout=30000)
    check("finished in done state", True)
    await ctx.close()


async def test_responsive(browser):
    print("\n== Responsive rendering (1440 / 900 / 414 / 375) ==")
    for width in (1440, 900, 414, 375):
        ctx, page = await open_page(browser, width)
        btn = page.locator('[data-testid="pdf-download"]')
        box = await btn.bounding_box()
        check(f"w={width}: button visible", await btn.is_visible())
        check(f"w={width}: tap target >= 44px", box and box["height"] >= 44, f"h={box and box['height']}")
        check(
            f"w={width}: inside viewport",
            box and box["x"] >= 0 and box["x"] + box["width"] <= width + 1,
            f"box={box}",
        )
        overflow = await page.evaluate(
            "document.documentElement.scrollWidth - document.documentElement.clientWidth"
        )
        check(f"w={width}: no horizontal overflow", overflow <= 1, f"overflow={overflow}px")
        await ctx.close()


async def test_download_on_mobile(browser):
    print("\n== Download works at mobile width (375) ==")
    ctx, page = await open_page(browser, 375)
    async with page.expect_download(timeout=30000) as dl_info:
        await page.click('[data-testid="pdf-download"]')
    download = await dl_info.value
    target = os.path.join(tempfile.mkdtemp(), download.suggested_filename)
    await download.save_as(target)
    with open(target, "rb") as f:
        header = f.read(5)
    check("mobile download is a valid PDF", header == b"%PDF-", f"header={header!r}")
    check("mobile file non-empty", os.path.getsize(target) > 2000)
    await ctx.close()


async def test_keyboard_access(browser):
    print("\n== Keyboard access ==")
    ctx, page = await open_page(browser, 1280)
    await page.focus('[data-testid="pdf-download"]')
    outline = await page.evaluate("getComputedStyle(document.activeElement).outlineStyle")
    check("focus ring visible", outline != "none", f"outline={outline}")
    async with page.expect_download(timeout=30000) as dl_info:
        await page.keyboard.press("Enter")
    download = await dl_info.value
    check("Enter triggers download", download.suggested_filename.endswith(".pdf"))
    await ctx.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        await test_generates_pdf(browser)
        await test_loading_state(browser)
        await test_responsive(browser)
        await test_download_on_mobile(browser)
        await test_keyboard_access(browser)
        await browser.close()
    print(f"\n{'-' * 40}\nFailed: {len(FAILED)}")
    for f in FAILED:
        print(f"  - {f}")
    sys.exit(0 if not FAILED else 1)


asyncio.run(main())
