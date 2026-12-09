function asyncFunc1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("some data1..");
      resolve("success");
    }, 4000);
  });
}

function asyncFunc2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("some data2..");
      resolve("success");
    }, 4000);
  });
}

console.log("fetching data1...");
asyncFunc1().then((res) => {
  console.log("fetching data2...");
  asyncFunc2().then((res) => {});
});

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
