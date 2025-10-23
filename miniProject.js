const { Builder, By } = require("selenium-webdriver");
const fs = require("fs");

(async function run() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.demoblaze.com/");
    await driver.sleep(500); // lühike paus, et esileht stabiliseeruks

    await driver.findElement(By.linkText("Laptops")).click();
    await driver.sleep(500); // oota, kuni kategooria sisu hakkab laadima

    await driver.wait(
      async () =>
        (await driver.findElements(By.css("#tbodyid .hrefch"))).length >= 5,
      10000
    );
    await driver.sleep(300); // väike buffer, et tekstid oleksid renderdatud

    const products = (
      await driver.findElements(By.css("#tbodyid .hrefch"))
    ).slice(0, 5);
    for (let i = 0; i < products.length; i++)
      console.log(`${i + 1}. ${await products[i].getText()}`);
    await driver.executeScript("window.scrollBy(0, 400);");
    await driver.sleep(300);

    const png = await driver.takeScreenshot();
    fs.writeFileSync("demoblaze_laptops.png", png, "base64");
    console.log("Saved: demoblaze_laptops.png");
  } finally {
    await driver.quit();
  }
})();
