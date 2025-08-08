import { describe, it, beforeEach, afterEach } from 'mocha'
import {
  Builder,
  By
} from 'selenium-webdriver'
import chrome from 'selenium-webdriver/chrome.js'
import fs from 'fs/promises'
import { strict as assert } from 'assert'
import { BrowserActions } from './browser.js'

describe('OrangeHRM Employee tests', function () {
  this.timeout(60000)

  let driver
  let browser

  beforeEach(async () => {
    const options = new chrome.Options()
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build()

    browser = new BrowserActions(driver)
    await browser.login({ username: 'Admin', password: 'admin123' })
  })

  afterEach(async () => {
    if (driver) {
      try {
        await driver.quit()
      } catch (e) {
        console.warn('Error quitting driver:', e)
      }
    }
  })

  it('logs in successfully', async () => {
    const heading = await driver.findElement(By.className('oxd-text--h6')).getText()
    assert.ok(heading)
  })

  it('creates a new client', async () => {
    await browser.newClient()
    const employeeName = await driver.findElement(By.xpath("//h6[contains(., 'John Doe')]")).getText()
    assert.ok(employeeName.includes('John Doe'))

    const screenshot = await driver.takeScreenshot()
    await fs.writeFile('newClient.png', screenshot, 'base64')
  })

  it('updates a client', async () => {
    await browser.updateClient()

    const screenshot = await driver.takeScreenshot()
    await fs.writeFile('updateClient.png', screenshot, 'base64')
  })

  it('deletes a client', async () => {
    const toastMessage = await browser.deleteClient()
    assert.ok(toastMessage.includes('Successfully Deleted'))

    const screenshot = await driver.takeScreenshot()
    await fs.writeFile('deleteClient.png', screenshot, 'base64')
  })
})
