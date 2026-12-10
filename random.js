const randomNumber=34;
const userOption=prompt("Enter your guess")
const option=Number(userOption)
let attempt=false
if(option===randomNumber){
    console.log("You did it, Hurry")
    attempt=true
    
}
else{
    while(option!==randomNumber && option<=100 && option>=0){
 if(option>70){
    console.log(`${option}: guess too high`)
    break
}
else if(option>50){
    console.log(`${option}: guess a bit lower`)
    break
}
else if(option<10){
    console.log(`${option}: guess too low`)
    break
} 
else if(option<30){
    console.log(`${option}: guess a bit high`)
    break
}
else if(option>30|| option<40){
    console.log("You are almost there")
    break
}
else{
    console.log("try again")
}
}
attempt++
}
console.log(attempt)
