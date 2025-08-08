import { By, Key, until } from 'selenium-webdriver'
import fs from 'fs/promises'

export class BrowserActions {
  constructor (driver) {
    this.driver = driver
  }

  async login ({ username, password }) {
    try {
      await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

      await login({ driver: this.driver, username, password })

      await this.driver.wait(until.elementLocated(By.className('oxd-text--h6')), 10000)

      const screenshot = await this.driver.takeScreenshot()
      await fs.writeFile('login.png', screenshot, 'base64')
    } catch (error) {
      console.error('An error occurred during login:', error)
    }
  }

  async newEmployee () {
    await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')
    // await login({ driver: this.driver, username: 'Admin', password: 'admin123' })

    await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')
    await this.driver.wait(until.elementLocated(By.xpath("//button[contains(., ' Add')]")), 10000)
    await this.driver.findElement(By.xpath("(//button[contains(., ' Add')])")).click()

    await this.driver.wait(until.elementLocated(By.className('oxd-text oxd-text--h6 orangehrm-main-title')), 10000)

    await this.driver.findElement(By.name('firstName')).sendKeys('John')
    await this.driver.findElement(By.name('lastName')).sendKeys('Doe')

    await this.driver.findElement(By.xpath("//button[contains(., ' Save')]")).click()

    await this.driver.wait(until.elementLocated(By.xpath("//h6[contains(., 'John Doe')]")), 10000)

    const screenshot = await this.driver.takeScreenshot()
    await fs.writeFile('newClient.png', screenshot, 'base64')
  }

  async updateEmployee () {
    await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')
    // await login({ driver: this.driver, username: 'Admin', password: 'admin123' })

    await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')

    const editBtn = By.xpath("//div[contains(@class,'oxd-table-row')]//div[div[normalize-space(text())='09557']]//ancestor::div[contains(@class,'oxd-table-row')]//button[i[contains(@class,'bi-pencil-fill')]]")

    await this.driver.wait(until.elementLocated(editBtn), 10000)
    await this.driver.findElement(editBtn).click()

    await this.driver.sleep(1000) // wait for the edit form to load

    await this.driver.findElement(By.name('firstName')).sendKeys(Key.CONTROL, 'a')
    await this.driver.findElement(By.name('firstName')).sendKeys('Jane')
    await this.driver.findElement(By.name('lastName')).sendKeys(Key.CONTROL, 'a')
    await this.driver.findElement(By.name('lastName')).sendKeys('Smith')

    const screenshot = await this.driver.takeScreenshot()
    await fs.writeFile('updateClient.png', screenshot, 'base64')
  }

  async deleteEmployee () {
    await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')
    // await login({ driver: this.driver, username: 'Admin', password: 'admin123' })

    await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')

    const deleteButton = By.xpath(
      "//div[contains(@class,'oxd-table-row')]//div[div[normalize-space(text())='1235']]//ancestor::div[contains(@class,'oxd-table-row')]//button[i[contains(@class,'bi-trash')]]"
    )
    const confirmButton = By.className('oxd-button oxd-button--medium oxd-button--label-danger orangehrm-button-margin')
    const toastLocator = By.css('div.oxd-toast-content--success p.oxd-toast-content-text')

    await this.driver.wait(until.elementLocated(deleteButton), 10000)
    await this.driver.findElement(deleteButton).click()

    await this.driver.wait(until.elementLocated(confirmButton), 10000)
    await this.driver.findElement(confirmButton).click()

    await this.driver.wait(until.elementLocated(toastLocator), 10000)

    // wait 1 second to ensure the toast message is displayed
    await this.driver.sleep(500)

    const screenshot = await this.driver.takeScreenshot()
    await fs.writeFile('deleteCLient.png', screenshot, 'base64')
  }

  async listEmployee () {
    await this.driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')
    // await login({ driver: this.driver, username: 'Admin', password: 'admin123' })

    const rows = await this.driver.findElements(By.css('div.oxd-table-row--with-border'))

    const clients = []

    for (const row of rows) {
      const id = await row.findElement(By.xpath(".//div[div[contains(text(),'Id')]]/div[contains(@class,'data')]")).getText()
      const firstName = await row.findElement(By.xpath(".//div[div[contains(text(),'First (& Middle) Name')]]/div[contains(@class,'data')]")).getText()
      const lastName = await row.findElement(By.xpath(".//div[div[contains(text(),'Last Name')]]/div[contains(@class,'data')]")).getText()

      clients.push({ id, firstName, lastName })
    }

    return clients
  }
}

async function login ({ driver, username, password }) {
  await driver.wait(until.elementLocated(By.name('username')), 10000)

  await driver.findElement(By.name('username')).sendKeys('Admin')
  await driver.findElement(By.name('password')).sendKeys('admin123', Key.RETURN)
}
