import puppeteer from "puppeteer";
import fs from "fs";

async function getCssOverview(url: string) {

    // Hi this is typical boiler plater ion think so you would ever touch it other then while doing the initlal setup 
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' }); 



    //POI team
    const colorData = await page.evaluate(() => {
        const colorCounts: Record<string, number> = {};
        const backgroundColorCounts: Record<string, number> = {};
        const fontFamilyCounts: Record<string, number> = {};

        const elements = document.querySelectorAll('*');

        elements.forEach(el => {
            const style = window.getComputedStyle(el);

            const color = style.color;
            if (color) {
                colorCounts[color] = (colorCounts[color] || 0) + 1;
            }

            const bg = style.backgroundColor;
            if (bg) {
                backgroundColorCounts[bg] = (backgroundColorCounts[bg] || 0) + 1;
            }

            const font = style.fontFamily;
            if (font) {
                fontFamilyCounts[font] = (fontFamilyCounts[font] || 0) + 1;
            }
        });

        function sortByCount(obj: Record<string, number>) {
            return Object.fromEntries(
                Object.entries(obj)
                    .sort((a, b) => b[1] - a[1])
            );
        }

        return {
            textColors: sortByCount(colorCounts),
            backgroundColors: sortByCount(backgroundColorCounts),
            fontFamilies: sortByCount(fontFamilyCounts)
        };
    });


    console.log('--- Unique Colors and Fonts Used ---');
    console.log(colorData);

    const jsonString = JSON.stringify(colorData, null, 1);
    fs.writeFile("css.json", jsonString, (err) => {
        if (err) {
            console.log("Something went wrong while making a json : ", err)
        }
    })

    await browser.close();
}

// replace ur url or prolly add a aquery param here 
getCssOverview('https://url.com');
