const { Builder, By, Key, until } = require("selenium-webdriver");
const fs = require("fs");

async function basicSearch() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.duckduckgo.com");

    await driver
      .findElement(By.name("q"))
      .sendKeys("Selenium WebDriver", Key.ENTER);

    await driver.wait(async () => {
      const els = await driver.findElements(By.css("h2 a"));
      return els.length >= 3;
    }, 10000);

    const results = (await driver.findElements(By.css("h2 a"))).slice(0, 3);
    for (let i = 0; i < results.length; i++) {
      const title = await results[i].getText();
      const url = await results[i].getAttribute("href");
      console.log(`${i + 1}. ${title}\n   ${url}`);
    }

    const png = await driver.takeScreenshot();
    fs.writeFileSync("duckduckgo_results.png", png, "base64");
    console.log(" Ekraanipilt: duckduckgo_results.png");
  } finally {
    await driver.quit();
  }
}

basicSearch();
