# Mobile Test Automation with WebdriverIO and Appium

## About the Project

This project demonstrates mobile test automation using **WebdriverIO 9**, **Appium**, and **JavaScript**.

The tests were developed and executed in an Android 11 emulator through Android Studio, covering authentication, form interactions, and touch gestures.

The project was created as a practical exercise to develop and demonstrate mobile automation skills.

## Technologies

- JavaScript
- WebdriverIO 9
- Appium
- UiAutomator2
- Mocha
- Node.js and npm
- Android Studio (Android 11 Emulator)

## Test Scenarios

| Scenario | Description |
|---|---|
| Login | Automated interaction with authentication fields and login flow. |
| Forms | Automated form filling and interaction with form elements. |
| Drag and Drop | Touch-based drag interaction to complete a puzzle. |
| Swipe | Automated screen swipe gestures. |

## Environment

The tests were executed using:

- **Platform:** Android
- **Android Version:** 11
- **Execution Environment:** Android Studio Emulator
- **Automation Driver:** UiAutomator2
- **Automation Framework:** Appium
- **Test Framework:** Mocha

## Installation

Clone the repository:

```bash
git clone https://github.com/LucasBaccin/teste-wdio.git
```

Navigate to the project directory:

```bash
cd teste-wdio
```

Install dependencies:

```bash
npm install
```

Make sure the Android 11 emulator is running and Appium is correctly configured with the UiAutomator2 driver.

## Running the Tests

The `package.json` file contains the test execution script.

Run the configured test suite with:

```bash
npm test
```

WebdriverIO uses the configuration defined in `wdio.conf.js` to connect to the Android emulator through Appium and execute the test specifications.

## Learning Outcomes

Through this project, I gained practical experience with:

- Mobile test automation using WebdriverIO and Appium.
- Android automation with UiAutomator2.
- Automating authentication and form interactions.
- Implementing touch gestures such as swipe and drag and drop.
- Configuring and executing mobile automated tests.

## Author

**Lucas Baccin**

[GitHub Profile](https://github.com/LucasBaccin)
