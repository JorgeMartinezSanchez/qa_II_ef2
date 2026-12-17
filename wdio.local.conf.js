import { config as baseConfig } from './wdio.conf.js'

export const config = {
    ...baseConfig,
    // Appium local ya corriendo en 127.0.0.1:4723 (no se lanza otro servidor)
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    protocol: 'http',
    user: undefined,
    key: undefined,
    services: [],
    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:platformVersion': '15.0',
        'appium:app': '/home/jorge/Downloads/tienda-qa-5.apk',
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 300
    }]
}
