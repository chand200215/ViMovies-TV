# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: guestuser.spec.js >> Validate the UI of Movies page
- Location: tests\guestuser.spec.js:64:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('img.img[alt=\'img\']').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('img.img[alt=\'img\']').first()

```

```yaml
- img "header_logo"
- button "Home"
- button "Sports"
- button "Movies"
- button "FREE OTTs"
- button "Web Series"
- img "subscribe_img"
- img "search_icon"
- text: SEARCH
- img "profile_icon"
- main
- img "datail_image"
- img "partner_icon"
- heading "Dhurandhar" [level=1]
- text: 2026 | 3h 25m | 3 Languages | Action,Thriller, Drama | A
- paragraph: A mystery man infiltrates Karachi's underworld, where one wrong move means death! Ready to dismantle the ISI-powered nexus, what's his endgame?
- heading [level=2]
- button "Sign In"
- button "like_iconMy Bingelist":
  - img "like_icon"
  - text: My Bingelist
- button "share":
  - img "share"
- heading "You May Also Like" [level=2]
- img
- img "partner_logo"
- heading "Radhe - Your Most Wanted Bhai" [level=5]
- heading "2021 | 1h 48m | Hindi | U/A 13+" [level=6]
- button "Watch Now"
- button "share_icon":
  - img "share_icon"
- img
- img "partner_logo"
- heading "Vijay The Master" [level=5]
- heading "2021 | 2h 50m | Hindi | U/A 13+" [level=6]
- button "Watch Now"
- button "share_icon":
  - img "share_icon"
- img
- img "partner_logo"
- heading "Maari" [level=5]
- heading "2018 | 2h 5m | Hindi | A" [level=6]
- button "Watch Now"
- button "share_icon":
  - img "share_icon"
- img
- img "partner_logo"
- heading "NH10" [level=5]
- heading "2015 | 1h 46m | Hindi | A" [level=6]
- button "Watch Now"
- button "share_icon":
  - img "share_icon"
- img
- img "partner_logo"
- heading "Kaithi" [level=5]
- heading "2019 | 2h 14m | Hindi | A" [level=6]
- button "Watch Now"
- button "share_icon":
  - img "share_icon"
- button "Next"
- heading "New Arrivals" [level=2]
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- button "Next"
- heading "Movies You'll Enjoy" [level=2]
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- img "display_image"
- img "partner_logo"
- button "Next"
- heading "Watch Vi Movies & TV anywhere anytime" [level=4]
- paragraph: Vi Movies and TV (ViMTV) is a one-stop entertainment destination where users can enjoy streaming their favorite content from the best of the OTT apps. Copyright © Vi Movies and TV. All Rights Reserved. Version 1.16.3
- heading "TV app" [level=5]
- list:
  - listitem:
    - link "android_logo":
      - /url: https://play.google.com/store/apps/details?id=com.vimtv&utm_source=web_footer&utm_medium=web_footer&utm_campaign=web_footer&utm_content=web_footer&utm_term=web_footer
      - img "android_logo"
  - listitem:
    - link "android_logo":
      - /url: https://www.amazon.in/VIBSL-Vi-Movies-and-TV/dp/B0CQRNK35F
      - img "android_logo"
  - listitem:
    - img "android_logo"
- heading "Mobile app" [level=5]
- list:
  - listitem:
    - link "multidevice_ios_logo":
      - /url: https://vimtv.app.link/kpSFZMY2sFb
      - img "multidevice_ios_logo"
  - listitem:
    - link "multidevice_android_logo":
      - /url: https://vimtv.app.link/DC2U3Pa3sFb
      - img "multidevice_android_logo"
- list:
  - listitem: About Us
  - listitem: Terms & Conditions
  - listitem: Privacy Policy
  - listitem: Grievance
  - listitem: FAQ
- alert: Dhurandhar - Watch Full Movie Online on Vi Movies and TV
```

# Test source

```ts
  38  | 
  39  |   async clickSubscribeIcon() {
  40  |     await this.clickByRole('img', { name: 'subscribe_img' });
  41  |   }
  42  | 
  43  |   async clickLeftArrow() {
  44  |     await this.clickByRole('img', { name: 'left arrow' });
  45  |   }
  46  | 
  47  |   async clickAddToBingeList() {
  48  |     await this.clickByRole('img', { name: 'add to bingelist' });
  49  |   }
  50  | 
  51  |   async clickSearchLink() {
  52  |     await this.searchLink.click();
  53  |   }
  54  | 
  55  | 
  56  |   async clickMoviesTab() {
  57  |     await this.ensureNavigationVisible();
  58  | 
  59  |     const moviesTab = this.page.getByRole('button', { name: 'Movies' });
  60  |     await moviesTab.waitFor({ state: 'visible', timeout: 10000 });
  61  |     await expect(moviesTab).toBeVisible();
  62  |     await moviesTab.click();
  63  |     await this.page.waitForLoadState('networkidle');
  64  |   }
  65  | 
  66  |   async clickSportsTab() {
  67  |     await this.ensureNavigationVisible();
  68  | 
  69  |     const sportsTab = this.page.getByRole('button', { name: 'Sports' });
  70  |     await sportsTab.waitFor({ state: 'visible', timeout: 10000 });
  71  |     await expect(sportsTab).toBeVisible();
  72  |     await sportsTab.click();
  73  |     await this.page.waitForLoadState('networkidle');
  74  |   }
  75  | 
  76  |   get firstCarouselCardImage() {
  77  |     return this.page.locator('.slick-slide.slick-active > div > .slider_image').first();
  78  |   }
  79  | 
  80  |   get myBingeListButton() {
  81  |     return this.page.getByRole('button', { name: 'like_iconMy Bingelist' });
  82  |   }
  83  | 
  84  |   get signInButton() {
  85  |     return this.page.getByRole('button', { name: 'Sign In' });
  86  |   }
  87  | 
  88  |   async clickPlayWatchNow() {
  89  |     await this.clickByRole('button', { name: 'PlayWatch Now' });
  90  |   }
  91  | 
  92  |   async clickCarouselDot(label, exact = false) {
  93  |     await this.clickByRole('button', { name: label, exact });
  94  |   }
  95  | 
  96  |   async ensureNavigationVisible() {
  97  |     const homeButton = this.page.getByRole('button', { name: 'Home' });
  98  |     if (await homeButton.count() === 0) {
  99  |       await this.clickLogoSection();
  100 |     }
  101 |   }
  102 | 
  103 |   async validateCarouselOnTab(tabName) {
  104 |     await this.ensureNavigationVisible();
  105 |     await this.navigateToNavItem(tabName);
  106 |     await this.clickPlayWatchNow();
  107 |   }
  108 | 
  109 |   get clickToExplore() {
  110 |     return this.page.getByText('Click to Explore');
  111 |   }
  112 | 
  113 |   async clickExplore() {
  114 |     await this.clickToExplore.scrollIntoViewIfNeeded();
  115 |     await this.clickToExplore.click({ force: true });
  116 |   }
  117 | 
  118 | //   async clickFirstEpisodeFreeShows() {
  119 | //     const link = this.zee5FirstEpisodeLink.first();
  120 | //     await link.scrollIntoViewIfNeeded();
  121 | //     await link.click({ force: true });
  122 | //   }
  123 | 
  124 | async clickFirstEpisodeFreeShows() {
  125 | 
  126 |   const link = this.zee5FirstEpisodeLink.first();
  127 |   await expect(link).toBeVisible({ timeout: 10000 });
  128 |   await link.waitFor({ state: 'visible' });
  129 |   await link.click({ force: true });
  130 | 
  131 | }
  132 | 
  133 | 
  134 | async clickFirstCarouselCard() {
  135 | 
  136 |   const carouselCard = this.page.locator("img.img[alt='img']").first();
  137 |   // Assertion - validate element is visible
> 138 |   await expect(carouselCard).toBeVisible({ timeout: 10000 });
      |                              ^ Error: expect(locator).toBeVisible() failed
  139 |     // Optional assertion after click
  140 |   await expect(carouselCard).toBeVisible();
  141 | 
  142 | }
  143 | 
  144 |   async clickMyBingeListCTA() {
  145 |     await this.myBingeListButton.scrollIntoViewIfNeeded();
  146 |     await this.myBingeListButton.click({ force: true });
  147 |   }
  148 | 
  149 | 
  150 |   async expectAddToBingePromptVisible() {
  151 |     await this.expectTextVisible('To add this content to');
  152 |   }
  153 | 
  154 |   async clickIllDoItLater() {
  155 |     await this.clickByRole('button', { name: "I'll do it later" });
  156 |   }
  157 | 
  158 |   async clickSignIn() {
  159 |     await this.signInButton.click();
  160 |   }
  161 | 
  162 |   async clickBack() {
  163 |     await this.backButton.click();
  164 |   }
  165 | 
  166 |   async enterMobileNumber(phoneNumber) {
  167 |     await this.fillByRole('textbox', { name: 'eg: 90000' }, phoneNumber);
  168 |   }
  169 | 
  170 |   async clickGetOtp() {
  171 |     await this.clickByRole('button', { name: 'Get OTP' });
  172 |   }
  173 | 
  174 |   async submitOtp(otp) {
  175 |     await this.page.waitForSelector('role=textbox[name="Please enter pin code"]', { timeout: 10000 });
  176 |     const digits = otp.split('');
  177 |     for (let index = 0; index < digits.length; index++) {
  178 |       await this.page.getByRole('textbox', { name: 'Please enter pin code' }).nth(index).fill(digits[index]);
  179 |     }
  180 |     await this.clickByRole('button', { name: 'Submit' });
  181 |   }
  182 | 
  183 |   async removeExistingSubscriptionIfPresent() {
  184 |     const removeButton = this.page.locator('text=Remove');
  185 |     if (await removeButton.count() > 1) {
  186 |       await removeButton.click();
  187 |       const logoutButton = this.page.locator('text=Log Out');
  188 |       if (await logoutButton.count() > 0) {
  189 |         await logoutButton.click();
  190 |       }
  191 |     }
  192 |   }
  193 | 
  194 |   async clickContinueWatching() {
  195 |     await this.clickByRole('button', { name: 'Continue Watching' });
  196 |   }
  197 | 
  198 |   async openProfile() {
  199 |     await this.clickByRole('img', { name: 'profile_icon' });
  200 |   }
  201 | 
  202 |   async signOut() {
  203 |     await this.page.getByText('Sign Out').click();
  204 |     await this.clickByRole('button', { name: 'Sign Out' });
  205 |   }
  206 | 
  207 |   async validateAllTabsCarousel() {
  208 |   const tabs = ['Home', 'Sports', 'Movies', 'FREE OTTs', 'Web Series'];
  209 | 
  210 |   for (const tab of tabs) {
  211 |     await this.validateCarouselOnTab(tab);
  212 |   }
  213 | }
  214 | async scrollTotheElement() {
  215 |   const zee5Section = this.page.locator("//*[text()='New Releases']");
  216 |   await zee5Section.scrollIntoViewIfNeeded();
  217 |   await this.page.waitForTimeout(2000);
  218 |   await zee5Section.click();
  219 |   const firstImage = this.page.locator("//img[@class='image']").first();
  220 |   await firstImage.scrollIntoViewIfNeeded();
  221 |   await firstImage.click();
  222 | }
  223 | }
  224 | 
```