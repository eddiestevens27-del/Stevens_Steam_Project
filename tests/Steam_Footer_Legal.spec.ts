import { test, expect } from '@playwright/test';

test('validate Steam footer and legal links', async ({ page }) => {
    
    // Navigate to the Steam store
    await page.goto('https://store.steampowered.com/', { waitUntil: 'domcontentloaded' });

    // Scroll to the bottom of the page
    await page.keyboard.press('End');
    await page.waitForTimeout(1000);

    // Define legal links and expected URL keywords
    // 'i' flag is used for case-insensitive matching
    const legalLinks = [
        { name: /privacy policy/i, expectedUrlPart: 'privacy' },
        { name: /^legal$/i, expectedUrlPart: 'legal' },
        { name: /subscriber agreement/i, expectedUrlPart: 'subscriber_agreement' },
        { name: /refunds/i, expectedUrlPart: 'refund' },
        { name: /cookies/i, expectedUrlPart: 'cookie' }
    ];

    // Verify each link has a valid destination URL
    for (const item of legalLinks) {
        const linkLocator = page.locator('a').filter({ hasText: item.name }).first();

        // getAttribute auto-waits for element existence
        const href = await linkLocator.getAttribute('href');

        // Assert that href exists and contains the expected keyword
        expect(href).not.toBeNull();
        expect(href?.toLowerCase()).toContain(item.expectedUrlPart);
    }
});