import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class CheckoutOverviewPage extends BasePage {
  readonly header: HeaderComponent;
  readonly summaryItems: Locator;
  readonly itemNames: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.summaryItems = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
  }

  private parseAmount(rawText: string | null): number {
    const match = rawText?.match(/\$([\d.]+)/);
    return match ? Number(match[1]) : 0;
  }

  async getSubtotal(): Promise<number> {
    return this.parseAmount(await this.subtotalLabel.textContent());
  }

  async getTax(): Promise<number> {
    return this.parseAmount(await this.taxLabel.textContent());
  }

  async getTotal(): Promise<number> {
    return this.parseAmount(await this.totalLabel.textContent());
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
