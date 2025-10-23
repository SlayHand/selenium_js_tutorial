const { Builder, By, Key, until } = require("selenium-webdriver");
const fs = require("fs");

(async function run() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://parabank.parasoft.com/parabank/index.htm");
    await driver.findElement(By.linkText("Register")).click();

    const fill = async (locator, val) =>
      (await driver.findElement(locator)).sendKeys(val);

    await fill(By.id("customer.firstName"), "Selenium");
    await fill(By.id("customer.lastName"), "User");
    await fill(By.id("customer.address.street"), "123 Test Street");
    await fill(By.id("customer.address.city"), "Testville");
    await fill(By.id("customer.address.state"), "TestState");
    await fill(By.id("customer.address.zipCode"), "12345");
    await fill(By.id("customer.phoneNumber"), "123-456-7890");
    await fill(By.id("customer.ssn"), "123-45-6789");

    const uname = `seleniumuser}`;
    await fill(By.id("customer.username"), uname);
    await fill(By.id("customer.password"), "TestPassword123");
    await fill(By.id("repeatedPassword"), "TestPassword123");

    await driver
      .findElement(By.css("input[type='submit'][value='Register']"))
      .click();

    await driver.wait(
      until.elementLocated(
        By.xpath(
          "//*[contains(., 'Your account was created successfully. You are now logged in.')]"
        )
      ),
      15000
    );

    await driver.findElement(By.linkText("Accounts Overview")).click();
    await driver.wait(
      until.elementLocated(By.xpath("//*[contains(., 'Accounts Overview')]")),
      10000
    );

    const png = await driver.takeScreenshot();
    fs.writeFileSync("parabank_accounts_overview.png", png, "base64");
    console.log(" Saved: parabank_accounts_overview.png");
    console.log(` Registered and logged in as: ${uname}`);
  } finally {
    await driver.quit();
  }
})();
