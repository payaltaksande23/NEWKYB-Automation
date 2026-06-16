import { Page } from "@playwright/test";
import { ParentScreenloading } from "../pages/Parentscreen.Page";

export async function navigationToBuildPort(page: Page) {
  const parentscreen = new ParentScreenloading(page);

  try {
    // verify parent screen
    await parentscreen.verifyPageTitle();

    // click building portfolio
    await parentscreen.clickBuildingPortfolio();

    // click card EOS-1-Munmabi
    await parentscreen.selectbuilding();

    //change the building
    await parentscreen.changebuilding();

    //click add widget
    await parentscreen.addwidgets();

  } catch (error) {
    await page.screenshot({
      path: `reports/navigation-failure-${Date.now()}.png`,
      fullPage: true
    });

    throw error; // fail the test properly
  }

}