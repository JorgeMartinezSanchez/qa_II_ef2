class PhoneSystemPage {

    get homeScreen() { return $('android=new UiSelector().className("android.view.ViewGroup").instance(7)')}

    async goToApps(){
        const { width, height } = await driver.getWindowSize()
        await driver.execute('mobile: swipeGesture', {
            left: 0,
            top: Math.round(height * 0.2),
            width,
            height: Math.round(height * 0.6),
            direction: 'up',     // 'up' | 'down' | 'left' | 'right'
            percent: 0.75        // qué tanto del elemento recorrer
        });
    }

    async swipeLeft(){
        const { width, height } = await driver.getWindowSize()
        await driver.execute('mobile: swipeGesture', {
            left: 0,
            top: Math.round(height * 0.2),
            width,
            height: Math.round(height * 0.6),
            direction: 'left',     // 'up' | 'down' | 'left' | 'right'
            percent: 0.75        // qué tanto del elemento recorrer
        });
    }

    async swipeRight(){
        const { width, height } = await driver.getWindowSize()
        await driver.execute('mobile: swipeGesture', {
            left: 0,
            top: Math.round(height * 0.2),
            width,
            height: Math.round(height * 0.6),
            direction: 'right',     // 'up' | 'down' | 'left' | 'right'
            percent: 0.75        // qué tanto del elemento recorrer
        });
    }


    async swipeUp(){
        const { width, height } = await driver.getWindowSize()
        await driver.execute('mobile: swipeGesture', {
            left: 0,
            top: Math.round(height * 0.2),
            width,
            height: Math.round(height * 0.6),
            direction: 'up',     // 'up' | 'down' | 'left' | 'right'
            percent: 0.75        // qué tanto del elemento recorrer
        });
    }

    async swipeDown(){
        const { width, height } = await driver.getWindowSize()
        await driver.execute('mobile: swipeGesture', {
            left: 0,
            top: Math.round(height * 0.2),
            width,
            height: Math.round(height * 0.6),
            direction: 'down',     // 'up' | 'down' | 'left' | 'right'
            percent: 0.75        // qué tanto del elemento recorrer
        });
    }

    async goBack(){
        await driver.back();
    }

    async goHome(){
        await driver.pressKeyCode(3);
    }

    async goRecentApps(){
        await driver.pressKeyCode(187);
    }

    async closeBackgroundAppSwipe(){
        await driver.execute('mobile: dragGesture', {
            startX: 540, startY: 1972,
            endX: 540,   endY: 90,
            speed: 2500   // píxeles por segundo
        });
    }
}

export default new PhoneSystemPage();