const employee = {
    calTax (){
        console.log("tax rate is 10%");
    },
};

const karanArjun = {
    salary : 50000,
};
const karanArjun1 = {
    salary : 50000,
};
const karanArjun2 = {
    salary : 50000,
};
const karanArjun3 = {
    salary : 50000,
};

karanArjun.__proto__ = employee;
karanArjun1.__proto__ = employee;
karanArjun2.__proto__ = employee;
karanArjun3.__proto__ = employee;