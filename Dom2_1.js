let div=document.querySelector("div");
console.log(div);

let id=div.getAttribute("id");
console.log(id);

let name=div.getAttribute("name");
console.log(name);

let para=document.querySelector("p");
console.log(para);

let class1=para.getAttribute("class");
console.log(class1);

let para1=document.querySelector("p");
console.log(para1.setAttribute("class","new class"));

let div1=document.querySelector("div");
div1.style.backgroundColor="green";
div1.style.fontSize="20px"
div.innerText="Hello"

let newBtn=document.createElement("button");
newBtn.innerText="click me!";
console.log(newBtn);

