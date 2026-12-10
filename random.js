const randomNumber=34;
let option;
let attempt=0;
do{
    option=Number(prompt("Enter a number"))
    attempt++
if(option===randomNumber){
    console.log("You did it, Hurry")   
}
 else if(option>70){
    console.log(`${option}: guess too high`)
}
else if(option>50){
    console.log(`${option}: guess a bit lower`)
}
else if(option<10){
    console.log(`${option}: guess too low`)
} 
else if(option<30){
    console.log(`${option}: guess a bit high`)
}
else if(option>30|| option<40){
    console.log(`${option}: You are almost there`)
}
else{
    console.log("try again")
}
}
while(option!==randomNumber && option<=100 && option>=0)
    console.log(`Attempts ${attempt}`)