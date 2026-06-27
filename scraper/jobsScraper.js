const axios = require("axios");
const cheerio = require("cheerio");

const scrapeGovtJobs = async () => {
  const url = "https://www.sarkariresult.com/latestjob.php";
  const res = await axios.get(url);
  const $ = cheerio.load(res.data);
  const jobs = [];

  $("table tr").each((i, el) => {
    const title = $(el).find("td").eq(1).text().trim();
    const link = $(el).find("a").attr("href");
    const date = $(el).find("td").eq(0).text().trim();

    if (title && link && date) {
      jobs.push({
        title,
        link: "https://www.sarkariresult.com" + link,
        date
      });
    }
  });

  return jobs.slice(0, 15); // limit to top 15
};

module.exports = scrapeGovtJobs;
