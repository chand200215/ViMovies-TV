 import { test } from '@playwright/test';
import { ViMoviesPage } from './pages/ViMoviesPage.js';

test('subscribe and sign out', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.clickSubscribeIcon();
  await viMoviesPage.enterMobileNumber('9164307373');
  await viMoviesPage.clickGetOtp();
  await viMoviesPage.submitOtp('3456');
  await viMoviesPage.removeExistingSubscriptionIfPresent();
  
  await viMoviesPage.openProfile();
  // await viMoviesPage.signOut();
});