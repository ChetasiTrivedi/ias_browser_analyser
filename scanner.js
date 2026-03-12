const puppeteer = require("puppeteer");

async function scanWebsite(url) {

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  let requests = [];

  page.on("request", req => {
    requests.push(req.url());
  });

  await page.goto(url, { waitUntil: "networkidle2" });

  const cookies = await page.cookies();

  await browser.close();

  return {
    requests,
    cookies
  };
}

module.exports = scanWebsite;
/*What this module does

Opens website in headless browser

Captures all network requests

Extracts cookies

Returns collected data*/

