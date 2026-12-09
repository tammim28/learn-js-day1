const getPromise = () => {
  return new Promise((resolve, reject) => {
    console.log("I am a promise.");
    resolve("success");
    // reject("error occured");
  });
};

let promise = getPromise();
promise.then((res) =>{
  console.log("promise fullfilled", res);
});

promise.catch((err) =>{
  console.log("rejected..", err);
})

// function getData(dataId, getNextData) {
//   return new Promise((resolve, reject) =>{
//     setTimeout(() => {
//     console.log("data", dataId);
//     resolve("success")
//     if (getNextData) {
//       getNextData();
//     }
//   }, 5000);
//   })

// }

// getData(1, () => {
//   getData(2, () => {
//     getData(3, () => {
//       getData(4);
//     });
//   });
// });
