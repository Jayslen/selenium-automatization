import { BrowserActions } from './browser.js'
import { Builder } from 'selenium-webdriver'

const driver = new Builder().forBrowser('chrome').build()

const actions = new BrowserActions(driver)

await actions.login({ username: 'Admin', password: 'admin123' })
await actions.listEmployee()
// await actions.newEmployee()
// await actions.updateEmployee()
// await actions.deleteEmployee()
