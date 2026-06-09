import { test } from '@playwright/test';
import { ViMoviesPage } from './pages/ViMoviesPage.js';

test('guest user navigation', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.clickLogoSection();
  await viMoviesPage.validateAllTabsCarousel();
  await viMoviesPage.clickSubscribeIcon();
  await viMoviesPage.clickLeftArrow();
  await viMoviesPage.clickAddToBingeList();
  await viMoviesPage.clickLeftArrow();
  await viMoviesPage.clickSearchLink();
  await viMoviesPage.navigateToNavItem('Home');
  await viMoviesPage.clickFirstEpisodeFreeShows();
  await viMoviesPage.clickBack();
  await viMoviesPage.clickExplore();
  console.log('Validate UI after launching ViMTV website as a guest user');
});


test('Validate the availability of carousal on all landing pages', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.validateAllTabsCarousel();
  await viMoviesPage.navigateToNavItem('Home');
  await viMoviesPage.clickCarouselDot('• 4');
  await viMoviesPage.clickCarouselDot('• 7');
  await viMoviesPage.clickCarouselDot('• 12');
  await viMoviesPage.clickCarouselDot('• 15');
  await viMoviesPage.clickCarouselDot('• 1', true);
});



test('Verified the functionality post clicking on My Bingelist CTA', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.scrollTotheElement();
  await viMoviesPage.clickMyBingeListCTA();
  await viMoviesPage.expectAddToBingePromptVisible();
  await viMoviesPage.clickIllDoItLater();
  await viMoviesPage.clickSignIn();
});


test('Validate the UI of sports page', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.clickLogoSection();
  await viMoviesPage.clickSubscribeIcon();
  await viMoviesPage.clickLeftArrow();
  await viMoviesPage.validateAllTabsCarousel();
  await viMoviesPage.clickFirstCarouselCard();
  await viMoviesPage.clickSportsTab();
  await viMoviesPage.clickPlayWatchNow();

});

test('Validate the UI of Free ott page', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.clickLogoSection();
  await viMoviesPage.clickSubscribeIcon();
  await viMoviesPage.clickLeftArrow();
  await viMoviesPage.validateAllTabsCarousel();
  await viMoviesPage.clickFreeOttTab();
  await viMoviesPage.clickPlayWatchNow();
});

test('Validate the UI of Web Series page', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.clickLogoSection();
  await viMoviesPage.clickSubscribeIcon();
  await viMoviesPage.clickLeftArrow();
  await viMoviesPage.validateAllTabsCarousel();
  await viMoviesPage.clickWebSeriesTab();
  await viMoviesPage.clickPlayWatchNow();
});

test('Validate the UI of Movies page', async ({ page }) => {
  const viMoviesPage = new ViMoviesPage(page);

  await viMoviesPage.open();
  await viMoviesPage.clickLogoSection();
  await viMoviesPage.clickSubscribeIcon();
  await viMoviesPage.clickLeftArrow();
  await viMoviesPage.validateAllTabsCarousel();
  await viMoviesPage.clickMoviesTab();
  await viMoviesPage.clickPlayWatchNow();
});


