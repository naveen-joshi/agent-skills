import { test, expect } from '@playwright/test';

test.describe('__COMPONENT_NAME__ Visual Tests', () => {
    // Base URL — adjust to project's dev server or Storybook
    const BASE_URL = 'http://localhost:6006'; // Storybook default

    test.beforeEach(async ({ page }) => {
        // Disable animations for deterministic screenshots
        await page.addStyleTag({
            content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          transition-duration: 0s !important;
        }
      `,
        });
    });

    // --- Desktop ---

    test('matches desktop baseline', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto(`${BASE_URL}/?path=/story/__component-path__`, {
            waitUntil: 'networkidle',
        });

        await expect(page.locator('#storybook-root')).toHaveScreenshot(
            '__COMPONENT_NAME__-desktop.png',
            { maxDiffPixelRatio: 0.01 }
        );
    });

    // --- Mobile ---

    test('matches mobile baseline', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.goto(`${BASE_URL}/?path=/story/__component-path__`, {
            waitUntil: 'networkidle',
        });

        await expect(page.locator('#storybook-root')).toHaveScreenshot(
            '__COMPONENT_NAME__-mobile.png',
            { maxDiffPixelRatio: 0.01 }
        );
    });

    // --- Variants ---
    // TODO: Add visual tests for each variant/state
    // test('matches hover state', async ({ page }) => {
    //   await page.goto(`${BASE_URL}/?path=/story/__component-path__`);
    //   await page.locator('[data-testid="component"]').hover();
    //   await expect(page.locator('#storybook-root')).toHaveScreenshot(
    //     '__COMPONENT_NAME__-hover.png'
    //   );
    // });
});
