let apiresults=new Promise(function (resolve, reject) {
    resolve({status: 200, message: "Success"});
})
apiresults.then(function(response){
    console.log(response.status);
    console.log(response.message);
});

let apiresults2=new Promise(function (resolve, reject) {
    reject({status: 400, message: "Error"});
});
apiresults2.catch(function(error){
    console.log(error.status);
    console.log(error.message);
});