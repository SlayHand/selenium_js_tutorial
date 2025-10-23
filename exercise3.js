const { Builder, By, Key, until } = require("selenium-webdriver");

async function basicSearch() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.w3schools.com/html/html_forms.asp");

    try {
      const btn = await driver.findElement(By.css("#accept-choices"));
      await btn.click();
    } catch (_) {
      await driver.executeScript(`
        const el = document.querySelector('.sn-v-cell');
        if (el) { el.style.display = 'none'; el.style.pointerEvents = 'none'; }
      `);
    }

    const first = await driver.wait(
      until.elementLocated(By.name("firstname")),
      5000
    );
    await driver.wait(until.elementIsVisible(first), 5000);

    await first.click();
    await first.clear();
    await first.sendKeys("Fredy");

    const last = await driver.wait(
      until.elementLocated(By.name("lastname")),
      5000
    );
    await last.clear();
    await last.sendKeys("Mõttus", Key.ENTER);

    console.log(
      "Form submitted with first name 'Fredy' and last name 'Mõttus'"
    );
  } finally {
    await driver.quit();
  }
}

basicSearch();
