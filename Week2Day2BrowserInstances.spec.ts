import {chromium, webkit, test} from "@playwright/test"

test('launch browser using browser instance',async () => {
    //launch browser : msedge
    const browser =await chromium.launch({headless:false,channel:'msedge'})
    //create the new context
    const context=await browser.newContext()

    //create the new page
    const page=await browser.newPage()

    await page.goto('https://www.redbus.in/')
    await page.waitForTimeout(4000)

    //print the title of page
    const pageTitle = await page.title()
    console.log("Page title is :", pageTitle)

    //print URL of the page
    const pageURL = await page.url()
    console.log("Page URL is :", pageURL)
})

// WEBKIT
//import {chromium, test} from "@playwright/test"
    test('launch browser using browser instance webkit',async () => {
    //launch browser : webkit
    const browser =await webkit.launch({headless:false,channel:'webkit'})
    //create the new context
    const context=await browser.newContext()

    //create the new page
    const page=await browser.newPage()

    await page.goto('https://www.flipkart.com/')
    await page.waitForTimeout(4000)

    //print the title of page
    const pageTitle = await page.title()
    console.log("Page title is :", pageTitle)

    //print URL of the page
    const pageURL = await page.url()
    console.log("Page URL is :", pageURL)
})