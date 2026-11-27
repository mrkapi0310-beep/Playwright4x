function test(name, callback) {
    console.log("test function called");
    callback();
}
test("test1", () => {
    console.log("callback function called");
})