const { Builder, By, Key, until } = require("selenium-webdriver");

async function basicSearch() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    // Open Wikipedia Selenium page
    await driver.get("https://en.wikipedia.org/wiki/Selenium_(software)");

    await driver.getTitle().then(function (title) {
      console.log("Page title is: " + title);
    });
  } finally {
    // Close the browser
    await driver.quit();
  }
}

basicSearch();
