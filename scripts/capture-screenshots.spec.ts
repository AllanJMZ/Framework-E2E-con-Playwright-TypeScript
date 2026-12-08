import fs from 'node:fs';
import path from 'node:path';
import { CHECKOUT_CUSTOMER, PRODUCTS, USERS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/pomFixtures';

const SCREENSHOTS_DIR = path.resolve(process.cwd(), 'docs/screenshots');

test.describe('Captura de pantallas por sección de SauceDemo', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  });

  test('captura el recorrido completo de secciones principales', async ({
    loginPage,
    inventoryPage,
    productDetailPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    page,
  }) => {
    // 1. Login
    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '01-login.png'),
      fullPage: true,
    });

    // 2. Catálogo / Inventory
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(inventoryPage.header.pageTitle).toHaveText('Products');
    await inventoryPage.addProductToCart(PRODUCTS.backpack.slug);
    await inventoryPage.addProductToCart(PRODUCTS.fleeceJacket.slug);
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '02-inventory.png'),
      fullPage: true,
    });

    // 3. Detalle de producto
    await inventoryPage.openProductDetail(PRODUCTS.backpack.name);
    await expect(productDetailPage.productName).toHaveText(
      PRODUCTS.backpack.name
    );
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '03-product-detail.png'),
      fullPage: true,
    });

    // 4. Carrito de compras
    await productDetailPage.header.openCart();
    await expect(cartPage.header.pageTitle).toHaveText('Your Cart');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '04-cart.png'),
      fullPage: true,
    });

    // 5. Checkout - Información del cliente
    await cartPage.proceedToCheckout();
    await expect(checkoutInfoPage.header.pageTitle).toHaveText(
      'Checkout: Your Information'
    );
    await checkoutInfoPage.fillCustomerInfo(CHECKOUT_CUSTOMER.valid);
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '05-checkout-info.png'),
      fullPage: true,
    });

    // 6. Checkout - Resumen de la orden
    await checkoutInfoPage.continue();
    await expect(checkoutOverviewPage.header.pageTitle).toHaveText(
      'Checkout: Overview'
    );
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '06-checkout-overview.png'),
      fullPage: true,
    });

    // 7. Checkout - Confirmación de compra
    await checkoutOverviewPage.finishOrder();
    await expect(checkoutCompletePage.completeHeader).toHaveText(
      'Thank you for your order!'
    );
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '07-checkout-complete.png'),
      fullPage: true,
    });
  });
});
