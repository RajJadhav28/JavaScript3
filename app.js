const student={//object
    fullName:"Raj Jadhav",
    marks:65.27,//marks-variables, property
    //printMarks - Method
    printMarks: function(){
    console.log("marks=", this.marks);  // Use 'this.marks' to access the object property
},
};
console.log(student);
console.log(student.fullName);
console.log(student.fullName);
console.log(student.marks);
student.printMarks();
student.toString; 
let arr=["apple","mango","Banana"];
console.log(arr);
arr.push("Litchi");
console.log(arr);
const employee={//employee-object, CalTax1-function
    calTax1(){
        console.log("tax rate is 10%");//method 1 for defining function--this is used most
    },
    calTax2:function(){
        console.log("tax rate is 10%");//method 2 for defining function
    },
};
employee.calTax1();
const karanArjun1={
    salary:50000,
}
const karanArjun2={
    salary:50000,
}
const karanArjun3={
    salary:50000,
}
const karanArjun4={
    salary:50000,
}
console.log(karanArjun1);
karanArjun1.__proto__=employee;
karanArjun2.__proto__=employee;
karanArjun3.__proto__=employee;
karanArjun4.__proto__=employee;
console.log(karanArjun1);
console.log(karanArjun2);
console.log(karanArjun3);
console.log(karanArjun4);
karanArjun1.calTax1();
const karanArjun5={
    salary:60000,
    calcTax(){
        console.log("tax rate is 20%");
    }
}
console.log("Salary:",karanArjun5);
karanArjun5.__proto__=employee;
karanArjun5.calTax1();
console.log(karanArjun5);
karanArjun5.calcTax();

class ToyotaCar{
    constructor(){
        console.log("creating new object");
    }
    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
    setBrand(brand){
        this.brand=brand;
    }
}
console.log(ToyotaCar);
let fortuner=new ToyotaCar();//a constructor will be called
let lexus=new ToyotaCar();//a constructor will be called
console.log(fortuner.start());
console.log(lexus.stop());
fortuner.setBrand("tata");
console.log(fortuner);

class ToyotaCar1{
    constructor(brand, mileage){
        console.log("creating new object");
        this.brand=brand;
        this.mileage=mileage;
    }
    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
    setBrand(brand){
        this.brand=brand;
    }
}
let fortuner1 =new ToyotaCar1("fortuner",10);//constructors- type forturner1 in console;
console.log(fortuner1);
let lexus1=new ToyotaCar1("lexus",10);//constructors- type lexus in console; 
console.log(lexus1);

class Person{
    constructor(){
        this.species="homo sapience";
    }
    eat(){
        console.log("eat");
    }
    sleep(){
        console.log("sleep");
    }
    work(){
        console.log("do nothing...")
    }
}
class Engineer extends Person{
    work(){
        console.log("solve problems, build something");
    }
}
let rajObj=new Engineer();
let obj1=new Person();

rajObj.eat();
rajObj.sleep();
rajObj.work();
console.log(rajObj);
console.log(obj1);

class Person1{
    constructor(){
        this.species="homo sapience";
    }
    eat(){
        console.log("eat");
    }
}
class Engineer1 extends Person1{
    constructor(branch){
        super();
        this.branch=branch;
    }
    work(){
        console.log("solve problems, build something");
    }
}
let engObj=new Engineer1("chemical engg");
console.log(engObj);

class Person2{
    constructor(name){
        this.species="homo sapience";
        this.name=name;
    }
    eat(){
        console.log("eat");
    }
}
class Engineer2 extends Person2{
    constructor(name){
        super(name);
    }
    work(){
        super.eat();
        console.log("solve problems, build something");
    }
}
let engObj1=new Engineer2("shraddha");
console.log(engObj1);
engObj1.work();
