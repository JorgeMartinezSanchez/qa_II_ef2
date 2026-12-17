import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'
import { config as baseConfig } from './wdio.conf.js'

const execFileAsync = promisify(execFile)

function resolveAdb() {
    const candidates = [
        process.env.ADB_PATH,
        process.env.ANDROID_HOME && path.join(process.env.ANDROID_HOME, 'platform-tools', 'adb'),
        process.env.ANDROID_SDK_ROOT && path.join(process.env.ANDROID_SDK_ROOT, 'platform-tools', 'adb'),
        '/home/jorge/Android/Sdk/platform-tools/adb',
        'adb'
    ].filter(Boolean)

    return candidates.find((candidate) => candidate === 'adb' || existsSync(candidate)) || 'adb'
}

async function takeAdbScreenshot(udid) {
    const adb = resolveAdb()
    const args = [...(udid ? ['-s', udid] : []), 'exec-out', 'screencap', '-p']
    let lastError

    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const { stdout } = await execFileAsync(adb, args, {
                encoding: 'buffer',
                maxBuffer: 30 * 1024 * 1024
            })

            if (stdout.length > 8 && stdout[0] === 0x89 && stdout[1] === 0x50 && stdout[2] === 0x4e && stdout[3] === 0x47) {
                return stdout.toString('base64')
            }

            throw new Error(`respuesta PNG inválida (${stdout.length} bytes)`)
        } catch (error) {
            lastError = error
            if (attempt < 3) {
                await new Promise((resolve) => setTimeout(resolve, 500))
            }
        }
    }

    throw lastError
}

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
    }],
    before: async function () {
        // Las capturas se piden con adb directo para no depender del screencap
        // interno de UiAutomator2, que en el emulador local tumba la instrumentación.
        await browser.overwriteCommand('takeScreenshot', async function () {
            const capabilities = browser.capabilities || {}
            const udid = capabilities.deviceUDID || capabilities.udid
            return takeAdbScreenshot(udid)
        })
    }
}
