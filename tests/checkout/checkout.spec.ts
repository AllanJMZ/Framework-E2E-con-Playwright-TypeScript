import {
  CHECKOUT_CUSTOMER,
  ERROR_MESSAGES,
  PRODUCTS,
} from '../../src/data/testData';
import { expect, test } from '../../src/fixtures/pomFixtures';

test.describe('Proceso de Compra End-to-End (Checkout)', () => {
  test('completa una compra E2E validando subtotal, impuestos y total', async ({
    authenticatedInventoryPage: inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    page,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack.slug);
    await inventoryPage.addProductToCart(PRODUCTS.fleeceJacket.slug);
    await inventoryPage.header.openCart();

    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);

    await checkoutInfoPage.submitCustomerInfo(CHECKOUT_CUSTOMER.valid);
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(checkoutOverviewPage.summaryItems).toHaveCount(2);

    const expectedSubtotal = Number(
      (PRODUCTS.backpack.price + PRODUCTS.fleeceJacket.price).toFixed(2)
    );
    const subtotal = await checkoutOverviewPage.getSubtotal();
    const tax = await checkoutOverviewPage.getTax();
    const total = await checkoutOverviewPage.getTotal();

    expect(subtotal).toBe(expectedSubtotal);
    expect(tax).toBeGreaterThan(0);
    expect(total).toBe(Number((subtotal + tax).toFixed(2)));

    await checkoutOverviewPage.finishOrder();

    await expect(page).toHaveURL(/.*checkout-complete\.html/);
    await expect(checkoutCompletePage.completeHeader).toHaveText(
      'Thank you for your order!'
    );
    await expect(checkoutCompletePage.ponyExpressImage).toBeVisible();

    await checkoutCompletePage.backHome();
    await expect(page).toHaveURL(/.*inventory\.html/);
    expect(await inventoryPage.header.getCartCount()).toBe(0);
  });

  test('valida campos obligatorios en el formulario de envío', async ({
    authenticatedInventoryPage: inventoryPage,
    cartPage,
    checkoutInfoPage,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS.onesie.slug);
    await inventoryPage.header.openCart();
    await cartPage.proceedToCheckout();

    await checkoutInfoPage.continue();
    await expect(checkoutInfoPage.errorMessage).toHaveText(
      ERROR_MESSAGES.firstNameRequired
    );

    await checkoutInfoPage.firstNameInput.fill(CHECKOUT_CUSTOMER.valid.firstName);
    await checkoutInfoPage.continue();
    await expect(checkoutInfoPage.errorMessage).toHaveText(
      ERROR_MESSAGES.lastNameRequired
    );

    await checkoutInfoPage.lastNameInput.fill(CHECKOUT_CUSTOMER.valid.lastName);
    await checkoutInfoPage.continue();
    await expect(checkoutInfoPage.errorMessage).toHaveText(
      ERROR_MESSAGES.postalCodeRequired
    );
  });
});
