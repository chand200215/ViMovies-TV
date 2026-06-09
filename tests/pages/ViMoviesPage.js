import { time } from 'node:console';
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class ViMoviesPage extends BasePage {
  constructor(page) {
    super(page);
    this.url = 'https://moviesandtv.myvi.in/';
  }

  get logoSection() {
    return this.page.locator('.logo_section');
  }

  get searchLink() {
    return this.page.locator('a').filter({ hasText: 'SEARCH' });
  }

  get zee5FirstEpisodeLink() {
    return this.page.getByRole('heading', { name: 'ZEE5 First Episode Free Shows' }).locator('a');
  }

  get backButton() {
    return this.page.getByRole('img', { name: 'back' });
  }

  async open() {
    await this.goto(this.url);
  }

  async clickLogoSection() {
    await this.logoSection.click();
  }

  async navigateToNavItem(name) {
    await this.clickByRole('button', { name });
  }

  async clickSubscribeIcon() {
    await this.clickByRole('img', { name: 'subscribe_img' });
  }

  async clickLeftArrow() {
    await this.clickByRole('img', { name: 'left arrow' });
  }

  async clickAddToBingeList() {
    await this.clickByRole('img', { name: 'add to bingelist' });
  }

  async clickSearchLink() {
    await this.searchLink.click();
  }


  async clickMoviesTab() {
    await this.ensureNavigationVisible();

    const moviesTab = this.page.getByRole('button', { name: 'Movies' });
    await moviesTab.waitFor({ state: 'visible', timeout: 10000 });
    await expect(moviesTab).toBeVisible();
    await moviesTab.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickSportsTab() {
    await this.ensureNavigationVisible();

    const sportsTab = this.page.getByRole('button', { name: 'Sports' });
    await sportsTab.waitFor({ state: 'visible', timeout: 10000 });
    await expect(sportsTab).toBeVisible();
    await sportsTab.click();
    await this.page.waitForLoadState('networkidle');
  }
   async clickWebSeriesTab() {
    await this.ensureNavigationVisible();

    const webSeriesTab = this.page.locator("//*[text()='Web Series']");
    await webSeriesTab.waitFor({ state: 'visible', timeout: 10000 });
    await expect(webSeriesTab).toBeVisible();
    await webSeriesTab.click();
    await this.page.waitForLoadState('networkidle');
  }
   async clickFreeOttTab() {
    await this.ensureNavigationVisible();

    const freeOttTab = this.page.getByRole('button', { name: 'Free Ott' });
    await freeOttTab.waitFor({ state: 'visible', timeout: 10000 });
    await expect(freeOttTab).toBeVisible();
    await freeOttTab.click();
    await this.page.waitForLoadState('networkidle');
  }

  get firstCarouselCardImage() {
    return this.page.locator('.slick-slide.slick-active > div > .slider_image').first();
  }

  get myBingeListButton() {
    return this.page.getByRole('button', { name: 'like_iconMy Bingelist' });
  }

  get signInButton() {
    return this.page.getByRole('button', { name: 'Sign In' });
  }

  async clickPlayWatchNow() {
    await this.clickByRole('button', { name: 'PlayWatch Now' });
  }

  async clickCarouselDot(label, exact = false) {
    await this.clickByRole('button', { name: label, exact });
  }

  async ensureNavigationVisible() {
    const homeButton = this.page.getByRole('button', { name: 'Home' });
    if (await homeButton.count() === 0) {
      await this.clickLogoSection();
    }
  }

  async validateCarouselOnTab(tabName) {
    await this.ensureNavigationVisible();
    await this.navigateToNavItem(tabName);
    await this.clickPlayWatchNow();
  }

  get clickToExplore() {
    return this.page.getByText('Click to Explore');
  }

  async clickExplore() {
    await this.clickToExplore.scrollIntoViewIfNeeded();
    await this.clickToExplore.click({ force: true });
  }

//   async clickFirstEpisodeFreeShows() {
//     const link = this.zee5FirstEpisodeLink.first();
//     await link.scrollIntoViewIfNeeded();
//     await link.click({ force: true });
//   }

async clickFirstEpisodeFreeShows() {

  const link = this.zee5FirstEpisodeLink.first();
  await expect(link).toBeVisible({ timeout: 10000 });
  await link.waitFor({ state: 'visible' });
  await link.click({ force: true });

}


async clickFirstCarouselCard() {

  const carouselCard = this.page.locator("img.img[alt='img']").first();
  // Assertion - validate element is visible
  await expect(carouselCard).toBeVisible({ timeout: 20000 });
    // Optional assertion after click
  await expect(carouselCard).toBeVisible();

}

  async clickMyBingeListCTA() {
    await this.myBingeListButton.scrollIntoViewIfNeeded();
    await this.myBingeListButton.click({ force: true });
  }


  async expectAddToBingePromptVisible() {
    await this.expectTextVisible('To add this content to');
  }

  async clickIllDoItLater() {
    await this.clickByRole('button', { name: "I'll do it later" });
  }

  async clickSignIn() {
    await this.signInButton.click();
  }

  async clickBack() {
    await this.backButton.click();
  }

  async enterMobileNumber(phoneNumber) {
    await this.fillByRole('textbox', { name: 'eg: 90000' }, phoneNumber);
  }

  async clickGetOtp() {
    await this.clickByRole('button', { name: 'Get OTP' });
  }

  async submitOtp(otp) {
    await this.page.waitForSelector('role=textbox[name="Please enter pin code"]', { timeout: 10000 });
    const digits = otp.split('');
    for (let index = 0; index < digits.length; index++) {
      await this.page.getByRole('textbox', { name: 'Please enter pin code' }).nth(index).fill(digits[index]);
    }
    await this.clickByRole('button', { name: 'Submit' });
  }

  async removeExistingSubscriptionIfPresent() {
    const removeButton = this.page.locator('text=Remove');
    if (await removeButton.count() > 1) {
      await removeButton.click();
      const logoutButton = this.page.locator('text=Log Out');
      if (await logoutButton.count() > 0) {
        await logoutButton.click();
      }
    }
  }

  async clickContinueWatching() {
    await this.clickByRole('button', { name: 'Continue Watching' });
  }

  async openProfile() {
    await this.clickByRole('img', { name: 'profile_icon' });
  }

  async signOut() {
    await this.page.getByText('Sign Out').click();
    await this.clickByRole('button', { name: 'Sign Out' });
  }

  async validateAllTabsCarousel() {
  const tabs = ['Home', 'Sports', 'Movies', 'FREE OTTs', 'Web Series'];

  for (const tab of tabs) {
    await this.validateCarouselOnTab(tab);
  }
}
async scrollTotheElement() {
  const zee5Section = this.page.locator("//*[text()='New Releases']");
  await zee5Section.scrollIntoViewIfNeeded();
  await this.page.waitForTimeout(2000);
  await zee5Section.click();
  const firstImage = this.page.locator("//img[@class='image']").first();
  await firstImage.scrollIntoViewIfNeeded();
  await firstImage.click();
}
}
