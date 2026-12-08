import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class ProductDetailPage extends BasePage {
  readonly header: HeaderComponent;
  readonly detailContainer: Locator;
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.detailContainer = page.locator('.inventory_details_container');
    this.productName = this.detailContainer.getByTestId('inventory-item-name');
    this.productDescription = this.detailContainer.getByTestId('inventory-item-desc');
    this.productPrice = this.detailContainer.getByTestId('inventory-item-price');
    this.addToCartButton = this.detailContainer.getByTestId('add-to-cart');
    this.removeButton = this.detailContainer.getByTestId('remove');
    this.backToProductsButton = page.getByTestId('back-to-products');
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  async goBackToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
