import { test } from "../hooks";

import { loginAndLandOnHome } from '../../src/flows/login.flow';

test('User should login and reach the home page', async ({ page }) => {
  await loginAndLandOnHome(page);
});


