import { Page, expect } from "@playwright/test";
import { ParentscreenLocators } from "../locators/parentscreen.locators";



  export class ParentScreenloading{
  constructor(private page : Page){}

  async verifyPageTitle(){
     //wait until the all the widgets present on the screen loaded
     //Assertion: all the widgets should load

     await expect(
        this.page.getByRole('link', { name: 'Home' })
       ).toBeVisible({timeout :20000});
    }

  async verifyuserProfile(){
     //Profile name name changes based  cred

     await expect(
        this.page.getByAltText(ParentscreenLocators.profilename)
     ).toBeVisible({timeout : 2000});
   }
  
  async clickBuildingPortfolio(){
      //click building portfolio button
      const goToBuildingPortfolio = this.page.getByRole( 'button', {name : ParentscreenLocators.BuildingportfolioNav
      });
      await goToBuildingPortfolio.waitFor({state : 'visible'});
      await goToBuildingPortfolio.click();

   }

   async selectbuilding(){
      //select building EOS-1-Mumbai
      const card1 = this.page.locator('h6.headerText', {
      hasText: ParentscreenLocators.cardheader
      });
      await this.page.waitForLoadState('networkidle');
      await this.page.waitForSelector('.cardHeader', { timeout: 30000 });
      await card1.waitFor({state : "visible"});
      await card1.click();
   }

   async changebuilding(){
   const dropdown = this.page.locator('#button-basic7');
   await dropdown.waitFor({ state: 'visible' });
   await dropdown.click();
   await this.page.getByText('EOS-Mumbai-1').click();
   }

   async addwidgets(){
      const widgetsign = this.page.getByText(ParentscreenLocators.Addwidgetsign);
      await widgetsign.click();
      const selectEnegrywidget = this.page.getByText(ParentscreenLocators.SelectWidget);
      const addwidgetbutton = this.page.getByRole('button', {name : ParentscreenLocators.AddWidgetButton});
      await addwidgetbutton.click();
   }


}
