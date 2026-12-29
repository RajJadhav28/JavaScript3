// // function hello(){
// //     console.log("hello");
// //     console.log("mello");
// // }
// // setTimeout(hello,4000);//timeout--first way to print

// //using arrow function to print

// console.log("one");
// console.log("two");

// setTimeout(()=>{
//     console.log("hello");
// }, 4000);

// console.log("three");
// console.log("four");6+

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a, b, sum){
//     sum(a,b);
// }
//  calculator(1, 2, sum);//method 1
// //method 2
// calculator(1, 2,(a, b)=>{
//     console.log(a+b);
// });
// const hello1=()=>{
//     console.log("hello1");
// }
// setTimeout(hello1, 3000);

// // function getData(dataId){
// //     console.log("data:",dataId);
// // }
// getData();
// getData(1);
// getData(2);
// getData(123);
// function getData(dataId){
//     setTimeout(()=>{
//         console.log("data:",dataId);
//     },2000);
// }
// getData(1);
// getData(2);
// getData(3);
// //data1
// //data2
// //data3
// function getData1(dataId, getNextData){
//     //2s
//     setTimeout(()=>{
//         console.log("data1:",dataId);
//         if(getNextData){
//         getNextData();
//         }
//     }, 2000);
// }
// getData1(1, ()=>{
//     getData1(2);
// });
// //call back hell
// getData1(1, ()=>{
//     console.log("getting data1");
//     getData1(2, ()=>{
//         console.log("getting data2");
//         getData1(3, ()=>{
//             console.log("getting data3");
//             getData1(4);
//             console.log("getting data4");
//         });
//     });
// });
// let promise=new Promise((resolve, rejected)=>{
//     console.log("I am a promise");
//     resolve(123);//now type promise on the console
//     // reject("some error occured!!!");
// });


function getData1(dataId, getNextData){
    return new Promise((resolve, rejected)=>{
        setTimeout(()=>{
            console.log("data2:",dataId);
            resolve("success");
            // reject("error");
            if(getNextData){
                getNextData();
            }
        }, 5000);
    });
}



// let promise1=getData1(123)
// promise--type these both lines in the console

// const getPromise=()=>{
//     return new Promise((resolve, rejected)=>{
//     console.log("I am a promise");
//     resolve("success");
//     // reject("some error occured");
//     });
// };
// let promise22=getPromise();
// promise22.then((res)=>{
//     console.log("promise fulfilled",res);
// });
// promise22.catch((err)=>{
//     console.log("promise rejected", err);
// });
//implementing primises in real time 

// function asyncFunc1(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("success");
//         }, 4000);
//     });
// }

// function asyncFunc2(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("success");
//         }, 4000);
//     });
// }

// console.log("fetching data1....");
// let p1=asyncFunc1();
// p1.then((res)=>{
//     console.log(res);
// });

// console.log("fetching data2....");
// let p2=asyncFunc2();
// p1.then((res)=>{
//     console.log(res);
// });

// promise chaining

// console.log("fetching data3...");
// let p3=asyncFunc1();
// p3.then((res)=>{
//     // console.log(res);
//     console.log("fetching data4...");
//     let p2=asyncFunc2();
//     p2.then((res)=>{
//         // console.log(res);
//     })
// });



function getData2(dataId){
    return new Promise((resolve, rejected)=>{
        setTimeout(()=>{
            console.log("data2:",dataId);
            resolve("success");
            // reject("error");
        }, 2000);
    });
}

//promise chaining
    // let p1=getData2(1);
    // p1.then((res)=>{
    //     console.log(res);
    //     let p2=getData2(2);
    //     p2.then((res)=>{
    //         console.log(res);
    //     })
    // });

    //promise chaining(second and easy type)
    // getData2(1).then((res)=>{
    //     console.log(res);
    // getData2(2).then((res)=>{
    //         console.log(res);
    //     })
    // });

    //promise chaining(third and actual type)
    // console.log("getting data1...");
    // getData2(1)
    // .then((res)=>{
    //     console.log("getting data2...");
    //     return getData2(2);
    // })
    // .then((res)=>{
    //     console.log("getting data3...");
    //    return getData2(3);
    // }).then((res)=>{
    //     console.log(res);
    // })

    async function hello(){
        console.log("hello");
    }//type hello(); in the console
    function api(){
        return new Promise((resolve, reject)=>{
            setTimeout(()=>{
                console.log("weather data");
                resolve(200);//200 is used for the api to show that the api call is successfully implemented
            }, 2000);
        });
    }

    async function getWeatherdata(){
        await api();//type getWeatherdata(); in console
        await api();//calling twice
    }
    //using async-await for getData2();
    // async function getAllData(){
    //     console.log("getting data1...");
    //     await getData2(1);
    //     console.log("getting data2...");
    //     await getData2(2);
    //     console.log("getting data3...");
    //     await getData2(3);
    //     console.log("getting data4...");
    //     await getData2(4);
    //     console.log("getting data5...");
    //     await getData2(5);
    // }//type getAllData(); in console


    // IIFE(Advance javascript concept) is used when we have to call the function only once, 
    // if we want to call the fuction twice then we have to copy past and again run it
    // when we use it then we don't have to call the function manually.

    
    (async function (){
        console.log("getting data1...");
        await getData2(1);
        console.log("getting data2...");
        await getData2(2);
        console.log("getting data3...");
        await getData2(3);
        console.log("getting data4...");
        await getData2(4);
        console.log("getting data5...");
        await getData2(5);
    })();