import { test, expect } from '@playwright/test';

test("Validate the Title of the page",({page})=>{

    page.goto("https://moviesandtv.myvi.in/");
    expect(page).toHaveTitle("Movies & TV - Watch Movies Online, TV Shows, Web Series on Vi Movies & TV");
   const titleofpage = await page.title();
    console.log("The title of the page is: " + titleofpage);
})