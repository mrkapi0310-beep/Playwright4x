let apiresults=new Promise((resolve, reject) => {
//resolve({status: 200, message: "Success"});
    reject({status: 400, message: "Error"});
});

apiresults.then((response) => {
    console.log(response.status);
    console.log(response.message);
}).catch((error) => {
    console.log(error.status);
    console.log(error.message);
}).finally(() => {
    console.log("Promise is settled");
});