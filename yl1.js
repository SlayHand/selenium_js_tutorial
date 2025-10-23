const { Builder, By } = require("selenium-webdriver");

(async function run() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://practice.expandtesting.com/add-remove-elements");

    const addBtn = await driver.findElement(
      By.xpath("//button[normalize-space()='Add Element']")
    );
    for (let i = 0; i < 5; i++) {
      await addBtn.click();
    }

    // kustuta kõik lisatud elemendid ühekaupa
    while (true) {
      const dels = await driver.findElements(
        By.xpath("//button[normalize-space()='Delete']")
      );
      if (dels.length === 0) break;
      await dels[0].click();
    }
  } finally {
    await driver.quit();
  }
})();
