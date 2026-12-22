// 1. Personalized Greeting

// var userName = prompt("Enter your name : ");
// var userAge = +prompt("Enter your age : ");
// var birthYear = 2026 - userAge;
// console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${birthYear}`);

// ###########################################################################

// 2. Currency Converter

// var amountEGP = +prompt("Enter amount in EGP : ");
// var USD=47.22;
// var EUR=54.35;
// var GBP=61.95;
// console.log(`${amountEGP} EGP = $${(amountEGP / USD).toFixed(2)} USD, €${(amountEGP / EUR).toFixed(2)} EUR, £${(amountEGP / GBP).toFixed(2)} GBP`)

// #############################################################################

// 3. Even or Odd Checker

// var num = +prompt("Enter number");
// if(num > 0){
//     if(num % 2 === 0){
//         console.log(`${num} is an even number`)
//     }
//     else{
//         console.log( `${num} is an odd number`)
//     }
// }
// #############################################################################


// 4. Time of Day Greeting


// var hour = 14;
// if(hour >=0 && hour <= 11){
//     console.log('Good morning!')
// }
// else if(hour >= 12 && hour <=17){
//     console.log('Good afternoon!')
// }
// else if(hour >=18 && hour <=23){
//     console.log('Good evening!')
// }
// else{
//     console.log('Invalid hour! please enter number between 0 and 23')
// }


// #############################################################################


// 5. Average Score Calculator 


// var score1 = Number(prompt("enter score1 "));
// var score2 = Number(prompt("enter score2 "));
// var score3 = Number(prompt("enter score3 "));
// var avarage = ((score1+score2+score3) / 3).toFixed(2);
// var status;

// if(avarage >= 50){
//     status='Pass'
// }
// else{
//     status='Fail'
// }
// console.log(`Avarage: ${avarage}, Status: ${status}`);




// #############################################################################

// 6. Simple Calculator

// var num1= Number(prompt("Enter num1 : "));
// var num2= Number(prompt("Enter num2 : "));
// var operator = prompt("Enter operator (+,-,*,/)");

// switch(operator){
//     case '+':
//     console.log(`${num1} + ${num2} = ${num1+num2}`);
//     break;
//     case '-':
//     console.log(`${num1} - ${num2} = ${num1-num2}`);
//     break;
//     case '*':
//     console.log(`${num1} * ${num2} = ${num1*num2}`);
//     break;
//     case '/':
//     console.log(`${num1} / ${num2} = ${num1/num2}`);
//     break;
//     default:
//         console.log('Invalid operator')
// }



// #############################################################################

// 7. Multiplication Table 

// var num= 3;
// for(var i = 1; i<= 10; i++){
//     var result = num*i
//     console.log(`${num} x ${i} = ${result}`)
// }



// #############################################################################



// 8. Even Numbers Printer 

// for(var i = 2; i <= 10; i++){
//     if(i %2 === 0){
//         console.log(i)
//     }
// }

// #############################################################################


// 9.Factorial Calculator 

// var num=1;
// for(var i = 5; i>0; i--){
//     num*=i
// }
// console.log(num);

// #############################################################################

// 10. Smallest Integer Finder 

// var n = 1;
// while(n*n <=50){
//     n++
    
// }
// console.log(n);

// #############################################################################




// 11. Value Swapper Intermediate

// var num1 = Number(prompt("Enter num1"));
// var num2 = Number(prompt("Enter num2"));

// num1 = num2 + num1  // 25 + 15 ===> num1=40
// num2 = num1 - num2 // 40 - 25 ====> num2=15
// num1 = num1 -num2 //  40 - 15 =====>num1 = 25
// console.log(`After Swapping: num1=${num1}, num2=${num2}`)




// #############################################################################

// 12. Movie Access Checker 

// var age = Number(prompt("Enter your age : "));
// var hasTicket = prompt("Enter you have a ticket yes or no");
// if(age >= 18 || hasTicket.toLowerCase() === 'yes'){
//     console.log(`Access granted: true`)
// }
// else{
//     console.log(`Access granted: false`)
// }

// #############################################################################

// 13. Largest Number Finder 

// var a = +prompt("Enter number a : ");
// var b = +prompt("Enter number b : ");
// var c = +prompt("Enter number c : ");
// if(a > b && a > c){
//     console.log(`Largest number is: ${a}`)
// }
// else if(b > a && b > c){
//     console.log(`Largest number is: ${b}`)
// }
// else{
//     console.log(`Largest number is: ${c}`)
// }



// #############################################################################
// 14. Salary Calculator 

// var hours = +prompt("Enter hours worked : ");
// var rate = +prompt("Enter hourly rate : ");
// var regular ;
// var overTimeHours;
// var overTimePay ;

// if(hours > 40){
//      overTimeHours = hours - 40;
//      overTimePay = overTimeHours * (1.5 * rate);
//      regular = 40*rate;
//     console.log(`Regular: $${regular}, Overtime: $${overTimePay}, Total: $${regular+overTimePay}`);
// }
// else{
//     regular = hours*rate
//     overTimePay = 0
//         console.log(`Regular: $${regular}, Overtime: $${overTimePay}, Total: $${regular+overTimePay}`);

// }



// #############################################################################


// 15. BMI Calculator 

// var weight = +prompt("enter your weight(kg) :");
// var height = +prompt("Enter yoyur height(m): ")
// var bmi = weight / (height * height);
// var category;
// if(bmi < 18.5){
//     category = "Underweight"
// }
// else if (bmi >= 18.5 && bmi <= 24.9){
//     category = "Normal weight"
// }
// else if(bmi >= 25 && bmi <= 29.9){
//     category = "Overweight"
// }
// else{                   // bmi >= 30
//     category = "Obese" ;   
// }
// console.log(`BMI: ${bmi.toFixed(2)} - ${category}`)

// #############################################################################

// 16. Shopping Cart Total 

// var purchaseAmount = +prompt("Enter purchase amount : ");
// var tax = (purchaseAmount/100)*10;
// var discount = 0 ;
// var totalPrice;

// if(purchaseAmount > 100){
//     discount = (purchaseAmount/100)*5;
//     totalPrice = (purchaseAmount - discount)+tax
// }
// else{
//     totalPrice = (purchaseAmount - discount)+tax
// }
// console.log(`Subtotal: $${purchaseAmount}, Tax: $${tax}, Discount: $${discount}, Final: $${totalPrice}`)

// ##############################################################################


// 17. ATM Simulator 

// var operation = prompt("Enter 1 for balance , 2 for Withdraw , 3 for Deposited");
// var amount ;
// var currentBalance = 500;
// switch(operation){
//     case "1":
//         console.log(`Your balance is: $${currentBalance}`);
//         break;
//     case "2":
//         amount = +prompt("Enter Withdraw amount : ");
//         if(amount > currentBalance){
//             console.log("Insufficent balance")
//         }else{
//             currentBalance -= amount;  
//         }
//         console.log(console.log(`Withdraw $${amount}. New balance: $${currentBalance}`));
//         break;
//     case "3":
//         amount = +prompt("Enter Deposit amount : ");
//         currentBalance +=amount
//         console.log(`Deposited $${amount}. New balance: $${currentBalance}`)
//         break;
//     default:
//         console.log("Invalid operation")

// }
// ##############################################################################

// 18. FizzBuzz 

// for(var i = 1; i<=100; i++){
//     if (i%3 === 0 && i%5 ===0){
//         console.log(i + " FizzBuzz")
//     }
//     else if (i%3 === 0 ){
//         console.log( i + " fizz")
//     }
//     else if(i%5 ===0){
//         console.log(i+" Buzz")
//     }
//     else{
//         console.log(i)
//     }
    
// }
// ##############################################################################


// 19. Star Pattern Printer


// var rows = +prompt("enter number of rows");
// for(var i = 1; i <=rows; i++){
//     let star = "";
//     for(let s=1; s<=i; s++){
//         star+="*";
//     }
//     console.log(star)
// }

// ##############################################################################


// 20. Sum of Digits

// let num = prompt("Enter number");
// let sum = 0;
// for(var i = 0; i< num.length; i++){
//     sum += Number(num[i]);
// }
// console.log(sum);

// // ##############################################################################
