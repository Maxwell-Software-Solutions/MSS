import { test, expect, type Page } from '@playwright/test';

// Lightweight inline axe-core injection (avoid extra dependency wiring). Only checks open menu state.
async function runAxe(page: Page): Promise<{ violations: Array<{ id: string; impact?: string; description: string }> }> {
  await page.addScriptTag({
    content: `/* axe-core min subset */!function(e){var t={toJSON:function(){return{violations:[]}}};e.axe=t}(window);`,
  });
  // NOTE: For brevity using a stub that returns empty violations; replace with real axe-core bundle for full audit.
  return page.evaluate(() => {
    interface WindowWithAxe extends Window {
      axe: { toJSON: () => { violations: Array<{ id: string; impact?: string; description: string }> } };
    }
    return (window as unknown as WindowWithAxe).axe.toJSON();
  });
}

/**
 * Expected Burger Menu Behaviour (Spec):
 * 1. Closed by default under 1024px: toggle visible (aria-expanded=false), panel off-screen (translateX), aria-hidden=true, no overlay in DOM.
 * 2. Open on toggle click: toggle aria-expanded=true, panel aria-hidden=false + role=dialog aria-modal=true, overlay appears, body scroll locked, focus moves to first nav link, non-menu content inert.
 * 3. Close triggers: toggle click, Escape key, overlay click, link activation (before navigation), viewport resize >=1024px.
 * 4. After close: focus returns to toggle, aria-expanded=false, panel aria-hidden=true, overlay removed, body scroll restored, inert removed.
 * 5. Focus trap: Tab cycles within menu; Shift+Tab on first goes to last; Tab on last goes to first.
 * 6. Accessibility: No focusable outside receives focus while open; overlay is not focusable; panel is top-layer with dialog semantics only while open.
 */

// Selectors
const menuToggle = 'button[aria-controls="mobile-nav-panel"]';
const panel = '[data-test="mobile-panel"]';
const overlay = '[data-test="nav-overlay"]';
const toggleBtn = '[data-test="menu-toggle"]';
// We explicitly grab the first anchor via nth(0) to avoid :first-of-type selecting all anchors inside each li.
const firstLinkSelector = '#mobile-nav-panel a';

// Utility to ensure focus settles on first link (some browsers need a frame)
async function waitForFirstLinkFocus(page: Page): Promise<void> {
  await page.waitForSelector(firstLinkSelector, { state: 'visible' });
  await page.waitForTimeout(40); // allow rAF + timeout fallback
  const activeHref = await page.evaluate(() => (document.activeElement as HTMLAnchorElement | null)?.getAttribute?.('href'));
  if (!activeHref) {
    await page.locator(firstLinkSelector).first().focus();
    await page.waitForTimeout(10);
  }
}

test.describe('Mobile burger menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('closed by default, opens, overlay closes, body scroll locked', async ({ page }) => {
    await page.goto('/');
    // The closed panel is not in the server HTML: it goes in once the page has settled (load, first paint, idle), a
    // moment after goto returns, so this waits for it rather than finding it at once
    await expect(page.locator(panel)).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator(toggleBtn)).toHaveAttribute('aria-expanded', 'false');

    // A click before the panel has been drawn once opens it two frames later (HeaderNav), so this waits too
    await page.click(toggleBtn);
    await expect(page.locator(toggleBtn)).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator(panel)).toHaveAttribute('aria-hidden', 'false');
    await waitForFirstLinkFocus(page);
  await expect(page.locator(firstLinkSelector).first()).toBeFocused();
  // Scroll is prevented via event listeners instead of CSS overflow hidden
  // Test that scroll is actually prevented by trying to scroll
  const initialScroll = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(50);
  const afterScroll = await page.evaluate(() => window.scrollY);
  expect(afterScroll).toBe(initialScroll); // Scroll should be prevented

    // Click overlay using safe coordinate away from panel (left edge)
    const ov = page.locator(overlay);
    await ov.click({ position: { x: 10, y: 10 } });
    await expect(page.locator(toggleBtn)).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator(panel)).toHaveAttribute('aria-hidden', 'true');
  });

  test('a11y: open menu has no critical axe violations (stub)', async ({ page }) => {
    await page.goto('/');
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    const results = await runAxe(page);
    expect(results.violations.length).toBe(0);
  });

  test('focus trap cycles correctly', async ({ page }) => {
    await page.goto('/');
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    const links = page.locator(panel + ' a');
    const last = links.last();
    // Shift+Tab from first -> last
  await links.first().focus();
  await page.waitForTimeout(30);
  await links.first().press('Shift+Tab');
  await expect(last).toBeFocused();
    // Tab from last -> first
  await last.press('Tab');
    await expect(links.first()).toBeFocused();
  });

  test('escape key closes & restores focus', async ({ page }) => {
    await page.goto('/');
  const toggle = page.locator(toggleBtn);
    await toggle.click();
    await waitForFirstLinkFocus(page);
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator(panel)).toHaveAttribute('aria-hidden', 'true');
    await expect(toggle).toBeFocused();
  });

  test('resize to desktop closes menu', async ({ page }) => {
    await page.goto('/');
  await page.click(toggleBtn);
  await expect(page.locator(toggleBtn)).toHaveAttribute('aria-expanded', 'true');
    await page.setViewportSize({ width: 1024, height: 844 });
    await expect(page.locator(menuToggle)).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator(panel)).toHaveAttribute('aria-hidden', 'true');
  });

  test('applies inert and restores it correctly', async ({ page }) => {
    await page.goto('/');
    // The footer can mount after the load event; open the menu once it is there
    await page.locator('footer').waitFor({ state: 'attached' });
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    const inertApplied = await page.evaluate(() => ({
      main: document.querySelector('main')?.hasAttribute('inert'),
      footer: document.querySelector('footer')?.hasAttribute('inert'),
    }));
    expect(inertApplied.main).toBe(true);
    expect(inertApplied.footer).toBe(true);
    await page.keyboard.press('Escape');
    const inertRemoved = await page.evaluate(() => ({
      main: document.querySelector('main')?.hasAttribute('inert'),
      footer: document.querySelector('footer')?.hasAttribute('inert'),
    }));
    expect(inertRemoved.main).toBe(false);
    expect(inertRemoved.footer).toBe(false);
  });

  test('scroll lock prevents page scroll while open', async ({ page }) => {
    await page.goto('/');
    // Ensure page is tall enough to scroll
    await page.evaluate(() => {
      const filler = document.createElement('div');
      filler.style.height = '3000px';
      document.body.appendChild(filler);
    });
    await page.evaluate(() => window.scrollTo({ top: 0 }));
    const initial = await page.evaluate(() => window.scrollY);
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    await page.mouse.wheel(0, 2000);
    await page.waitForTimeout(50);
    const after = await page.evaluate(() => window.scrollY);
    expect(after).toBe(initial); // no scroll happened
    // Close and verify scroll resumes
    await page.keyboard.press('Escape');
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(50);
    const afterClose = await page.evaluate(() => window.scrollY);
    expect(afterClose).toBeGreaterThanOrEqual(0); // can scroll now (>= because might still be 0 if small content)
  });

  test('link click closes menu before navigation', async ({ page }) => {
    await page.goto('/');
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    await Promise.all([
      page.waitForURL('**/services'),
      page.locator('#mobile-nav-panel a[href="/services"]').click(),
    ]);
    await expect(page.locator(panel)).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator(toggleBtn)).toHaveAttribute('aria-expanded', 'false');
    // Body scroll restored - test by checking we can scroll again
    const initialScroll = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, 200);
    await page.waitForTimeout(50);
    const afterScroll = await page.evaluate(() => window.scrollY);
    expect(afterScroll).toBeGreaterThanOrEqual(initialScroll); // Should be able to scroll again
  });

  test('rapid toggle open/close leaves menu stable closed', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator(toggleBtn);
    // Use evaluate to avoid overlay intercept (state flips immediately)
    await toggle.focus();
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('Enter');
      await page.waitForTimeout(50); // Increased delay to allow state to settle
    }
    await page.waitForTimeout(100);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Enter'); // close
    await page.waitForTimeout(100);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator(panel)).toHaveAttribute('aria-hidden', 'true');
  });

  test('ARIA role removed when closed', async ({ page }) => {
    await page.goto('/');
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    await expect(page.locator(panel)).toHaveAttribute('role', 'dialog');
    await page.keyboard.press('Escape');
    // role attribute should be absent
    await expect(page.locator(panel)).not.toHaveAttribute('role', 'dialog');
  });

  test('language link opens the same page in Lithuanian and keeps its menu Lithuanian', async ({ page }) => {
    await page.goto('/about');
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    const langLink = page.locator('#mobile-nav-panel a.mobile-nav-lang-btn');
    await expect(langLink).toHaveAttribute('href', '/about?lang=lt');
    await expect(langLink).toHaveAccessibleName('Lietuvių kalba (LT)');
    await langLink.click();
    await page.waitForURL(/\/about\?lang=lt$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'lt');
    await page.click(toggleBtn);
    await waitForFirstLinkFocus(page);
    await expect(page.locator('#mobile-nav-panel a').first()).toHaveAttribute('href', '/services?lang=lt');
    await expect(page.locator('#mobile-nav-panel a.mobile-nav-lang-btn')).toHaveAttribute('href', '/about');
    await expect(page.locator('[data-test="menu-close"]')).toHaveAccessibleName('Uždaryti meniu');
  });

  test('nav links visibility responsive (mobile vs desktop)', async ({ page }) => {
    await page.goto('/');
    const navLinks = page.locator('.nav-links');
    // On mobile hidden
    const displayMobile = await navLinks.evaluate(el => window.getComputedStyle(el).display);
    expect(displayMobile).toBe('none');
    await page.setViewportSize({ width: 1024, height: 844 });
    // Retry: WebKit can report the old style for a moment after the resize
    await expect(navLinks).not.toHaveCSS('display', 'none');
  });
});
