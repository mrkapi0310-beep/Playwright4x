let testresults=new Promise((resolve, reject) => {
    resolve({status: 200, message: "Success"});
})
testresults.then((response) => {
    console.log(response.status);
    console.log(response.message);
});

let testresults2=new Promise((resolve, reject) => {
    reject({status: 400, message: "Error"});
});
testresults2.catch((error) => {
    console.log(error.status);
    console.log(error.message);
});