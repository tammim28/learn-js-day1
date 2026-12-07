class toyotaCar {
    constructor(brand, milage){
        console.log("ceating new object");
        this.brand = brand;
        this.milage =  milage;
    }

    start (){
        console.log("star");
    }

    stop (){
        console.log("stop");
    }
}

let fortuner = new toyotaCar("Fortuner", 10);
let lexus = new toyotaCar("Lexus", 14);
