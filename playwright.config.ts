import { defineConfig, devices } from '@playwright/test';
import { getEnvironmentData, requireConfigured } from './Scripts/environment';
import { TIMEOUT_BASE } from './Scripts/timeouts';
 
const data = getEnvironmentData();
 
export default defineConfig({
  testDir: './Tests',
  testMatch: '**/*.Test.ts',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: TIMEOUT_BASE,
  expect: { timeout: TIMEOUT_BASE },
  outputDir: 'test-results',
  reporter: [['list', { printSteps: true }]],
  use: {
    baseURL: requireConfigured(data.baseURL, 'baseURL'),
    headless: false,
    actionTimeout: TIMEOUT_BASE,
    navigationTimeout: TIMEOUT_BASE,
    screenshot: 'off',
    trace: 'off',
    video: 'off',
  },
  projects: [
    {
      name: 'edge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        launchOptions: {
          slowMo: 1000,
          // Ajuste da sessão de teste para o sistema interno que usa HTTP.
          args: [
            '--disable-features=HttpsUpgrades,HttpsFirstModeIncognito,HttpsFirstBalancedModeAutoEnable',
          ],
        },
      },
    },
  ],
});
 
