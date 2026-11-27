function test(name, callback) {
    console.log("test function called");
    callback();
}

function callback() {
    console.log("callback function called");
}

test("test1", callback);
