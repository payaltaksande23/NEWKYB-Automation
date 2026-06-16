import { test, expect } from '@playwright/test';

import { loginAndLandOnHome } from "../../src/flows/login.flow";
import { navigationToBuildPort } from '../../src/flows/parentscreen.flow';

test('user navigates to the building portfolio screen', async ({page})=> {
  await loginAndLandOnHome(page);
  await navigationToBuildPort(page);
});