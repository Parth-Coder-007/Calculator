const one=document.getElementById("one");
const two=document.getElementById("two");
const three=document.getElementById("three");
const four=document.getElementById("four");
const five=document.getElementById("five");
const six=document.getElementById("six");
const seven=document.getElementById("seven");
const eight=document.getElementById("eight");
const nine=document.getElementById("nine");
const ac=document.getElementById("clear");
const zero=document.getElementById("zero");
const del=document.getElementById("delete");
const add=document.getElementById("add");
const equal=document.getElementById("calculate");
const sub=document.getElementById("subtract");
const mul=document.getElementById("multiply");
const div=document.getElementById("divide");
const per=document.getElementById("percent");
const sign=document.getElementById("sign");
const desi=document.getElementById("decimal");
var display_two=document.getElementById("current-value");
var display_one=document.getElementById("previous-value");
let x;
let calculated;
const historyList = document.getElementById("history-list");

let history = [];
function addHistory(num1, operator, num2, result) {

    let li = document.createElement("li");

    li.innerText = `${num1} ${operator} ${num2} = ${result}`;

    historyList.prepend(li);

    history.push({
        firstNumber: num1,
        operator: operator,
        secondNumber: num2,
        result: result
    });
}
zero.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
  display_two.value+=0;
});
one.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
   if (display_two.value === "0") {
        display_two.value = "1";
    } else {
        display_two.value += "1";
    }

});
two.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "2";
    } else {
        display_two.value += "2";
    }
  
});
three.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "3";
    } else {
        display_two.value += "3";
    }
});
four.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "4";
    } else {
        display_two.value += "4";
    }
});
five.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "5";
    } else {
        display_two.value += "5";
    }
});
six.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "6";
    } else {
        display_two.value += "6";
    }
});
seven.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "7";
    } else {
        display_two.value += "7";
    }
});
eight.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "8";
    } else {
        display_two.value += "8";
    }
});
nine.addEventListener("click",(event)=>{
  if(calculated){
    calculated=false;
    display_two.value=0;
  }
    if (display_two.value === "0") {
        display_two.value = "9";
    } else {
        display_two.value += "9";
    }
});
ac.addEventListener("click",(event)=>{
  display_two.value=0;
  display_one.value=0;
    x = undefined;
});
del.addEventListener("click", () => {
    display_two.value = display_two.value.slice(0, -1);

    if (display_two.value === "" || display_two.value === "-") {
        display_two.value = 0;
    }
});
add.addEventListener("click",(event)=>{
  display_one.value=display_two.value;
  display_two.value=0;
   x=add.innerText;
});
sub.addEventListener("click",(event)=>{
  display_one.value=display_two.value;
  display_two.value=0;
   x=sub.value;
});
mul.addEventListener("click",(event)=>{
  display_one.value=display_two.value;
  display_two.value=0;
   x=mul.value;
});
div.addEventListener("click",(event)=>{
  display_one.value=display_two.value;
  display_two.value=0;
   x=div.value;
});
per.addEventListener("click",(event)=>{
  
  let ans=display_two.value/100;
  console.log(ans);
  display_two.value=ans;
  display_one.value=0;
  
});
sign.addEventListener("click",(event)=>{
  display_two.value=display_two.value*-1;
});
desi.addEventListener("click", () => {
    if (!display_two.value.includes(".")) {
        display_two.value += ".";
    }
}); 
equal.addEventListener("click", () => {

  if (x === undefined) {
    return;
}
    let ans;

    if (x == '+') {
        ans = Number(display_one.value) + Number(display_two.value);
    }
    else if (x == '-') {
        ans = Number(display_one.value) - Number(display_two.value);
    }
    else if (x == '*') {
        ans = Number(display_one.value) * Number(display_two.value);
    }
    else if (x == '/') {
        ans = Number(display_one.value) / Number(display_two.value);
    }
     addHistory(Number(display_one.value), x,  Number(display_two.value), ans);

    display_two.value = ans;
    display_one.value = 0;
    calculated=true;
});

