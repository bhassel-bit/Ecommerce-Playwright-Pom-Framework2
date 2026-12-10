const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
    testDir: './tests',
    retries: 1,
    workers: process.env.CI ? 1 : 4,
    timeout: 31000,
    expect: { timeout: 10000 },
    reporter: process.env.CI ? 'line' : 'html',
    use: {
        headless: !!process.env.CI,
        screenshot: 'only-on-failure',
        video: 'on-first-retry',
        trace: 'on-first-retry',
    },
    projects: [
        { name: 'chrome', use: { browserName: 'chromium' } },
        { name: 'firefox', use: { browserName: 'firefox' } },
        { name: 'edge', use: { browserName: 'chromium', channel: 'msedge' } },
        { name: 'safari', use: { browserName: 'webkit' } },
    ],
});
