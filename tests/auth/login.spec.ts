import { ERROR_MESSAGES, USERS } from '../../src/data/testData';
import { expect, test } from '../../src/fixtures/pomFixtures';

test.describe('Autenticación (Login & Logout)', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('inicia sesión correctamente con standard_user', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(inventoryPage.header.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('muestra error al intentar iniciar sesión con usuario bloqueado', async ({
    loginPage,
  }) => {
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.lockedOut);
  });

  test('muestra error con credenciales inválidas', async ({ loginPage }) => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      ERROR_MESSAGES.invalidCredentials
    );
  });

  test('valida campos obligatorios vacíos', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toHaveText(
      ERROR_MESSAGES.usernameRequired
    );

    await loginPage.dismissError();
    await expect(loginPage.errorMessage).toBeHidden();

    await loginPage.login(USERS.standard.username, '');
    await expect(loginPage.errorMessage).toHaveText(
      ERROR_MESSAGES.passwordRequired
    );
  });

  test('cierra sesión correctamente desde el menú lateral', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(inventoryPage.header.pageTitle).toHaveText('Products');

    await inventoryPage.header.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
