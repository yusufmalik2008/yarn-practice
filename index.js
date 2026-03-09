// Yarn PNP loads from .pnp.cjs cache - no node_modules!

const express = require('express');
const {Builder, By, until} = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const service = new chrome.ServiceBuilder(); // Auto-downloads driver
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send('Yarn PNP + Expressjs + selenium'));
let driver = null;
app.get('/test-selenium', async (req, res) => {
  try {
    if (!driver) {
      driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(
          new chrome.Options()
            .addArguments('--headless=new', '--no-sandbox', '--disable-dev-shm-usage')
        )
        .build();
    }
    
    await driver.get('https://example.com');
    await driver.wait(until.elementLocated(By.tagName('h1')), 10000);
    const title = await driver.findElement(By.tagName('h1')).getText();
    res.json({title, success: true});
  } catch (e) {
    res.status(500).json({error: e.message, driverReady: !!driver});
  }
}); //http://localhost:3000/test-selenium



app.listen(3000, () => console.log('Server on http://localhost:3000'));

