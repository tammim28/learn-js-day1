function api () {
  return new Promise((resolve, reject) =>{
    setTimeout(() =>{
      console.log("weather api...");
      resolve(200);
    }, 2000);
  });
}

async function getWeatherData () {
  await api(); 
  await api();
}






function getData(dataId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", dataId);
      resolve("success");
    }, 2000);
  });
}

// promise chaining
// getData(1)
//   .then((res) => {
//     return getData(2);
//   })
//   .then((res) => {
//     return getData(3);
//   })
//   .then((res) => {
//     console.log(res);
//   });

// getData(1, () => {
//   getData(2, () => {
//     getData(3, () => {
//       getData(4);
//     });
//   });
// });
