// // how to make variable

// // let name="Aryan";
// // let age = 20;
// // console.log(name);
// // console.log(age);
// // number
// let a = 10;
// let b = 1.4;
// console.log(a,b);
// // string
// let c="Aryan";
// let d="Akash";
// console.log(c,d);
// // boolean
// let login=true;
// let login1 = false;
// console.log(login , login1);
// // undefined

// let user;
// const p = 23;
// console.log(user,p);
// // bigint
// let num=1232323232434354545n;
// console.log(num);

// // null

// let weather = null;
// console.log(typeof weather);


// // symbol

// const id1=Symbol("id");
// console.log(id1);

// // array
// let arr = [10,"Aryan",0.1];
// console.log(arr);

// object

// let obj={
//     name: "Aryan",
//     account:12312,
//     age:20,
//     category:"gen"
// }
// // function add(){
// //     console.log("Hello");
// // }

// // add();

// for(let i=0;i<=100;i++){
     
//      console.log(i);
// }

// let a = '121ii';
// let b = Number(a);
// console.log(typeof b)

// let a =10;
// let b = String(a);
// console.log(typeof b)
 
// let a = true;
// let b = Number(a);
// console.log(b);
// console.log(typeof b);

// let a = "0.1"
// let b = "0.2"
// let c = Number(a)+ Number(b);
// console.log(c);


// 1: null is loosely equal to undefined only
// console.log(null==undefined); // rule
// console.log(null===undefined)


// console.log(NaN==NaN);



// for(let i = 100; i>50;i--){
//     console.log(i);
// }
// let i = 0;
// while(i<=10){
//     console.log(i);
//     i++;
// }
// let age = 14;
// if(age>=18){
//     console.log("Eligible to vote")
// }
// else{
//     console.log("not-Eligible to vote")
// }
// let a = new Number(10);
// let b = 20;

// console.log( typeof a, typeof b);


// console.log(Math.floor(Math.random()*11)+15); 
// console.log(Math.floor(Math.random()*9999)+1000);
// const str1 = "Aryan";
// const str2 = 'Aryan Kumar';
// const day = 23;
// const str = `Aryan Victus Akash ${day}`;
// console.log(str1,str2,str3)
// const a = "Aryan";
// const b = "Kumar";
// const c = a+" "+b;
// console.log(c);
// const str =`"Aryan" "Akash"`
// console.log(str.replace("Akash","Kumar"))
// const name = "Aryan,Arya,Akash,Suraj";
// console.log(name.split(","))

// const now = new Date();
// console.log(now.toString());


// Array
// let marks = [ 20,44,50];
// marks.unshift(30);
// console.log(marks );
// let arr = [ 10,40,50,60,70,80];

// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }
// for(let num of arr){
//     console.log(num);
// }

// const arr = [10,20,40,50];
// const arr1 = ["Aryan",90,80,60];
// const arr2 = ["Kumar",37,57,67,84];
// const arr3 = [...arr,...arr1,...arr2];
// console.log(arr3);
// const names=["Aryan","Kumar","Rohit","Mohit","Charlie"];
// console.log(names.sort());


// Object

// const user = {
//     name: "Aryan",
//     Age: 20,
//     emailid:"A@gmail.com",
//     amount:5000
    
// }
// // object ko destructure krna
// // const{name,Age}=user;

// console.log(Object.entries(user));


// for(let keys in user){
//     console.log(keys,user[keys]);
//}


// console.log(user);
// user.adhar = 1234;
// console.log(user);
// user.amount = 5000;
// delete user.emailid;
// console.log(user)

// const arr = [10,20,30,40,50];
// const [first,sec,third]= arr;
// console.log(first,sec,thirdj);
// const users = {
//     name: "Aryan",
//     Age: 20,
//     emailid:"A@gmail.com",
//     amount:5000
    
// }
// object ko destructure krna
// const{name,Age}=user;

// console.log(Object.entries(user));
// const user = {
//     name: "Aryan",
//     Age: 20,
//     emailid:"A@gmail.com",
//     amount:5000,
//     greeting: function(){
//         console.log("Aryan is coming")
//     }
    
// }
// user.greeting();




// Function
// function greeting(){
//     console.log("Hello Aryan,With Victus");
// }

// function addNumber(num1,num2){
//     const sum = num1+num2;
//     console.log(sum);

// }
// greeting();
// addNumber(3,4);
// addNumber(8,9);
// function subNumber(num1,num2){
// const subs = num1-num2;
// console.log(subs);
// }
// subNumber(5,3);




// rest operator********************
// function addNumber(...num){
//        console.log(num);
//        let sum = 0;
//        for(let n of num){
//         sum+=n;
//        }
//        console.log(sum);

// }
// addNumber(2,6);
// addNumber(9,8,7);
// addNumber(75,66,5,43);

// function subNumber(...num){
//     console.log(num);
//     let subs = 0;
//     for(let n of num){
//         subs+=n;
//     }
//     console.log(subs);
// }
// subNumber(7,4);

// function addNumber(num1,num2){
//     sum = num1+num2;
//     console.log(sum);
// }
// addNumber(2,3);


// arrow function********

// const addNumber = (a,b,c)=>a+b+c;
  

// console.log(addNumber(3,5,9));

// IIFE

// (function greeting(){
//     console.log("Hello")
// })();

// function OrderPlaced(){
//     console.log("we started");
// }


// function payment(amount){
//     console.log(` ${amount} payment has initialized`)
//     console.log("payment is received");
//     OrderPlaced();

// }
// payment(600);
// let a = 70;
// let b = 40;
// function addNumber(num1,num2){
//    let sum = num1+num2;
//    return sum;
// }
// let sumResult1 = addNumber(a,b);
// let sumResult2 = addNumber(30,50);
// console.log(sumResult1,sumResult2);
// let a = 10;
// let b = 40;
// function addNumber(num1,num2){
//     let sum = num1+num2;
//     return sum;

// }
// let sumResult1=addNumber(a,b);
// console.log(sumResult1);

// const addNumber = (a,b,c)=> a+b+c;

// console.log(addNumber(2,4,5));





// Foreach loop,Filter.map,reducer,set

// const arr = [10,20,30,80,90];
// let sum = 0;

// arr.forEach((number)=>{
//     sum+=number;
// })

// console.log(sum);

// const arr = [10,20,39,53,55];
//  let sum = 0;

//  arr.forEach((number)=>{
//     sum+=number;
//  })
//  console.log(sum);


// Filter

// const arr = [10,20,39,53,55];
// const newArr=arr.filter((number)=> number>25);

// console.log(newArr);

// const arr = [10,20,203,40,50,38,47];
// const newArr=arr.filter((number)=> number<40);

// console.log(newArr);

// arr.filtering = function(compare){
//     const ans = [];

//     for(let num of this){
//         if(compare(num)){
//             ans.push(num);
//     }
// }
    
//     return ans;

// }
// const newArr = arr.filtering((num)=>num>25);

// console.log(newArr);

// const products =[
//     {id:1,name:"Laptop",categor:"Electronics",price:500000},
//     {id:4,name:"Laptop",categor:"Electronics",price:533000},
//     {id:2,name:"mobile",categor:"Electronics",price:45000},
//     {id:3,name:"Laptop",categor:"Electronics",price:35000}
// ];
// const newPrice = products.filter((product)=> product.price>35000).sort((a,b)=>b.price-a.price);
// console.log(newPrice);

// // MAPPING

// // const arr = [10,20,203,40,50,38,47];

// // const newArr = arr.map((num)=> num-10);
// // console.log(newArr);

// // const Answer = products.map((product)=> ({name:product.name,price:product.price}));
// // console.log(Answer);
// const Ans = products.map((product)=> ({categor:product.categor,price:product.price}));
// console.log(Ans);

// SET 

// const arr = [10,20,20,20,30,30,40,50,60];
// console.log(arr);

// const s1 = new Set(arr);
// s1.add(11);
// console.log(s1.has(30));

// MAP

const m1 = new Map([
    ["Aryan",80],
    [90,"Aryan"],
    [true,67],
    [[10,20,30],"Rohan"]
]);
console.log(m1);