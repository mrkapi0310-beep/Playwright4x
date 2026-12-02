function asyncSyncExample() {
    return new Promise((resolve, reject) => {
        resolve("Async/Await Example Completed");
    });
}

// This is a simple example of async/await usage
async function performAsyncOperations() {
    try {
        const browserResult = await OpenBrowser();
        console.log(browserResult);
    } catch (error) {
        console.error("An error occurred:", error);
    }
}