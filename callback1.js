function sum(a,b){
    console.log(a+b);
}
function multiply(a,b){
    console.log(a*b);
}
function calculator(a,b, functioncallback){
    functioncallback(a, b);
}
// calculator(1,2,sum);//method 1
calculator(1,2,multiply);
calculator(1, 2,(a, b)=>{//method 2
    console.log(a+b);
});