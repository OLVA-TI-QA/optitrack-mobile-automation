import type { ChainablePromiseElement } from 'webdriverio';

type ScreenElement = ChainablePromiseElement;

export default class BaseScreen {
  async click(element: ScreenElement): Promise<void> {
    const resolvedElement = await element;
    await resolvedElement.waitForDisplayed({ timeout: 10000 });
    await resolvedElement.click();
  }

  async type(element: ScreenElement, value: string): Promise<void> {
    const resolvedElement = await element;
    await resolvedElement.waitForDisplayed({ timeout: 10000 });
    await resolvedElement.setValue(value);
  }

  async clearAndType(element: ScreenElement, value: string): Promise<void> {
    const resolvedElement = await element;
    await resolvedElement.waitForDisplayed({ timeout: 10000 });
    await resolvedElement.clearValue();
    await resolvedElement.setValue(value);
  }

  async getText(element: ScreenElement): Promise<string> {
    const resolvedElement = await element;
    await resolvedElement.waitForDisplayed({ timeout: 10000 });
    return await resolvedElement.getText();
  }

  async isDisplayed(element: ScreenElement): Promise<boolean> {
    try {
      const resolvedElement = await element;
      await resolvedElement.waitForDisplayed({ timeout: 10000 });
      return await resolvedElement.isDisplayed();
    } catch {
      return false;
    }
  }
}
