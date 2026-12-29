const URL="https://dragonball-api.com/api/characters/2";
// let promise= fetch(URL);
// console.log(promise);

// const URL = "https://dragonball-api.com/api/characters/2";

// const getFacts = async () => {
//     console.log("getting data....");
//     let response = await fetch(URL);
//     console.log(response);
// };

//printing the status
// const getFacts = async () => {
//     console.log("getting data....");
//     let response = await fetch(URL);
//     console.log(response.status);
    
    
// };

// Actually CALL the function:
//to get the data in the format we want
const factPara=document.querySelector("#fact");
const btn=document.querySelector("#btn");


// Every thing over here is done with the help of async await

const getFacts= async ()=>{
    console.log("getting data...");
    let response=await fetch(URL);
    console.log(response);//JSON format
    //console.log(response.status)
    // You'll probably also want to parse the JSON response:
    let data = await response.json();//json() is used to make the data readable
    // console.log(data.description);
    factPara.innerText=data.description;

};
btn.addEventListener("click", getFacts);
// getFacts();

//Now we are gona do the same work with promise chaning

// function getFacts(){
//     fetch(URL).then((response)=>{
//         return response.json();
//     }).then((data)=>{
//         console.log(data);
//         factPara.innerText=data.description;
//     });
// }
// btn.addEventListener("click", getFacts);
