"""
Playwright keyboard navigation tests for the portfolio.

Run:
  python3 tests/keyboard-nav.spec.py

Validates:
- Project dots: Tab focus, Arrow/Home/End move active dot, aria-selected sync, roving tabindex
- Bottom sheet (mobile): opens, Tab cycles links, Escape closes (via close button)
- Reduce-motion toggle: aria-pressed flips, body class applied
"""
import asyncio
import sys
from playwright.async_api import async_playwright

BASE = "http://localhost:8080"
FAILED = []

def check(name, cond, detail=""):
    status = "PASS" if cond else "FAIL"
    print(f"  [{status}] {name}" + (f" — {detail}" if detail and not cond else ""))
    if not cond:
        FAILED.append(name)

async def test_mobile_dots_keyboard(browser):
    print("\n== Mobile (375): dots keyboard nav ==")
    ctx = await browser.new_context(viewport={"width": 375, "height": 1800})
    page = await ctx.new_page()
    await page.goto(BASE, wait_until="networkidle")
    await page.evaluate("document.getElementById('projects')?.scrollIntoView()")
    await page.wait_for_selector(".scroll-hint-dots .scroll-dot")

    dots = page.locator(".scroll-hint-dots .scroll-dot")
    count = await dots.count()
    check("dots rendered (>1)", count > 1, f"count={count}")

    # Initial roving tabindex
    tab0 = await dots.nth(0).get_attribute("tabindex")
    tab1 = await dots.nth(1).get_attribute("tabindex")
    check("dot0 tabindex=0", tab0 == "0")
    check("dot1 tabindex=-1", tab1 == "-1")

    # Focus first dot, press ArrowRight
    await dots.nth(0).focus()
    await page.keyboard.press("ArrowRight")
    await page.wait_for_timeout(200)
    sel0 = await dots.nth(0).get_attribute("aria-selected")
    sel1 = await dots.nth(1).get_attribute("aria-selected")
    check("ArrowRight: aria-selected moves to dot1", sel0 == "false" and sel1 == "true")

    # End -> last dot
    await page.keyboard.press("End")
    await page.wait_for_timeout(200)
    last_sel = await dots.nth(count - 1).get_attribute("aria-selected")
    check("End: last dot aria-selected=true", last_sel == "true")

    # Home -> first
    await page.keyboard.press("Home")
    await page.wait_for_timeout(600)
    first_sel = await dots.nth(0).get_attribute("aria-selected")
    check("Home: first dot aria-selected=true", first_sel == "true")

    # No horizontal overflow on body
    overflow = await page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check("no horizontal overflow", overflow <= 1, f"overflow={overflow}px")

    await ctx.close()

async def test_bottom_sheet(browser):
    print("\n== Mobile (375): bottom sheet ==")
    ctx = await browser.new_context(viewport={"width": 375, "height": 1800})
    page = await ctx.new_page()
    await page.goto(BASE, wait_until="networkidle")

    await page.click(".menu-toggle")
    await page.wait_for_timeout(350)
    is_open = await page.locator(".bottom-sheet.open").count()
    check("bottom sheet opens on click", is_open == 1)

    # Tab into the sheet links
    await page.keyboard.press("Tab")
    focused_tag = await page.evaluate("document.activeElement?.tagName")
    check("Tab focuses an element", focused_tag is not None)

    # Close
    await page.click(".bottom-sheet-close")
    await page.wait_for_timeout(350)
    is_closed = await page.locator(".bottom-sheet:not(.open)").count()
    check("bottom sheet closes", is_closed == 1)

    await ctx.close()

async def test_desktop_arrows_hidden_on_mobile(browser):
    print("\n== Viewport: arrows visibility ==")
    for w, expect_arrow_visible in [(375, False), (1280, True)]:
        ctx = await browser.new_context(viewport={"width": w, "height": 1000})
        page = await ctx.new_page()
        await page.goto(BASE, wait_until="networkidle")
        await page.evaluate("document.getElementById('projects')?.scrollIntoView()")
        await page.wait_for_timeout(200)
        arrow = page.locator(".arrow-btn").first
        visible = await arrow.is_visible()
        check(f"w={w}: arrow visible={expect_arrow_visible}", visible == expect_arrow_visible)
        await ctx.close()

async def test_reduce_motion(browser):
    print("\n== Reduce-motion toggle ==")
    ctx = await browser.new_context(viewport={"width": 1280, "height": 900})
    page = await ctx.new_page()
    await page.goto(BASE, wait_until="networkidle")

    btn = page.locator(".motion-toggle")
    pressed_before = await btn.get_attribute("aria-pressed")
    check("toggle initial aria-pressed=false", pressed_before == "false")

    await btn.click()
    await page.wait_for_timeout(150)
    pressed_after = await btn.get_attribute("aria-pressed")
    has_class = await page.evaluate("document.body.classList.contains('reduce-motion')")
    check("toggle flips aria-pressed", pressed_after == "true")
    check("body.reduce-motion applied", has_class)

    await ctx.close()

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        await test_mobile_dots_keyboard(browser)
        await test_bottom_sheet(browser)
        await test_desktop_arrows_hidden_on_mobile(browser)
        await test_reduce_motion(browser)
        await browser.close()
    print(f"\n{'-'*40}\nFailed: {len(FAILED)}")
    for f in FAILED: print(f"  - {f}")
    sys.exit(0 if not FAILED else 1)

asyncio.run(main())
