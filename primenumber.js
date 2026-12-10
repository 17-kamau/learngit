/*making a program that indetify prime and non prime numbers*/
const userInput=prompt("Enter a number")
const prime=Number(userInput)
if(prime%2===0){
    console.log(`Number:${prime} is not prime`)
}
else{
    console.log(`Number:${prime} is prime`)
}