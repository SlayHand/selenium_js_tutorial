const { Builder, By, Key, until } = require("selenium-webdriver");

(async function run() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.saucedemo.com/");
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver
      .findElement(By.id("password"))
      .sendKeys("secret_sauce", Key.ENTER);

    await driver.wait(
      async () =>
        (await driver.findElements(By.css(".inventory_item_name"))).length > 0,
      10000
    );

    const items = await driver.findElements(By.css(".inventory_item_name"));
    for (let i = 0; i < items.length; i++) {
      console.log(`${i + 1}. ${await items[i].getText()}`);
    }
  } finally {
    await driver.quit();
  }
})();
