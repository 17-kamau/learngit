/*2. Simple Calculator
The user enters two numbers and chooses an operation: add, subtract, multiply, or divide.
 The program calculates and prints the result.
Example: Input 10, 5, + → Output: 10 + 5 = 15*/
const num1=prompt("enter num1");
const num2=prompt("enter num2");
const option=prompt("Choose an operation \n1.Addition \n2.Subtraction \n3.Multiplication \n4.Division")
const number1=Number(num1);
const number2=Number(num2);
const userOption=Number(option);
   if(userOption===1){
    console.log(`${number1} + ${number2} = ${number1+number2}`)
   }
   else if (userOption===2){
    console.log(`${number1} - ${number2} = ${number1-number2}`)
   }
   else if (userOption===3){
    console.log(`${number1} * ${number2} = ${number1*number2}`)
   }
   else if (userOption===4){
    if(number2===0){
      console.log(`Invalid Operation of ${number2}`)
    }
    else{
      console.log(`${number1} / ${number2} = ${number1/number2}`)
    }
   }
   else{
    console.log("Choose a valid Operation")
   }

