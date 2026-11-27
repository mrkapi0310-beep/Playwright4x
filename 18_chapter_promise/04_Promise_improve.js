function OpenBrowser() {
    return new Promise(function (resolve, reject) {
        resolve("Browser Opened");
    });
}

function OpenURL() {
    return new Promise(function (resolve, reject) {
        resolve("URL Opened");
    });
}

function ClickButton() {
    return new Promise(function (resolve, reject) {
        resolve("Button Clicked");
    });
}

function GetText() {
    return new Promise(function (resolve, reject) {
        resolve("Text Fetched");
    });
}

function CloseBrowser() {
    return new Promise(function (resolve, reject) {
        resolve("Browser Closed");
    });
}

function error() {
    return new Promise(function (resolve, reject) {
        reject("Error Occurred");
    });
}

OpenBrowser().then(function (result) {
    console.log(result);
    return OpenURL();
}).then(function (result) {
    console.log(result);
    return ClickButton();
}).then(function (result) {
    console.log(result);
    return GetText();
}).then(function (result) {
    console.log(result);
    return CloseBrowser();
}).then(function (result) {
    console.log(result);
}).catch(function (error) {
    console.log(error);
}).finally(function () {
    console.log("Test Completed");
});