console.log("Test1: Async callback function called");
setTimeout(() => {
    console.log("Test2: Async callback function called after 2 seconds");
}, 5000);
console.log("Test3: Async callback function called");