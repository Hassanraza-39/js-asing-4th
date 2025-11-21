// ARRAY chapter no:15
let fruits = ["Apple", "Mango", "Banana"];
console.log("Basic Array:", fruits);
console.log("1st:", fruits[0]);
console.log("2nd:", fruits[1]);
console.log("Length:", fruits.length);
fruits.push("Orange");   
fruits.unshift("Kiwi");  
console.log("After Add:", fruits);
fruits.pop();     
fruits.shift();   
console.log("After Delete:", fruits);
fruits.splice(1, 1); 
console.log("After Splice:", fruits);
console.log("Has Mango?", fruits.includes("Mango"));
console.log("Index of Banana:", fruits.indexOf("Banana"));
let line = fruits.join(" - ");
console.log("Join:", line);
fruits.reverse();
console.log("Reverse:", fruits);
// chapter no:16
let fruits = ["Apple", "Mango"];

fruits.push("Banana");
console.log(fruits);
fruits.pop();
console.log(fruits);
fruits.unshift("Kiwi");
console.log(fruits);
fruits.shift();
console.log(fruits);

fruits.splice(1, 1); 
chapter no:17
let nums = [10, 20, 30, 40];
nums.pop();
console.log(nums);

let nums = [10, 20];
nums.push(30);
console.log(nums);

let nums = [10, 20, 30];
nums.shift();
console.log(nums);

let nums = [20, 30];
nums.unshift(10);
console.log(nums);

let a = [1, 2, 3, 4, 5];
a.splice(2, 2);  
console.log(a); 

let a = [1, 2, 5];
a.splice(2, 0, 3, 4);
console.log(a); 

let a = [10, 20, 30];

a.splice(1, 1, 99);
console.log(a); 

let a = [10, 20, 30, 40];
let part = a.slice(1, 3);
console.log(part);
console.log(a);   


