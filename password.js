/**7. Password / PIN Validator
The user is asked to enter a PIN, for example 1234. They get a maximum of 3 attempts. 
If correct, print Access Granted. If all 3 attempts are wrong, print Access Denied.
 Account locked.
*/
let pin=1234
let attempt=0;
do{
    pin=Number(prompt("Enter your Pin"))
    attempt++
    if(pin===1234){
        console.log("Access Granted")
        break
    }
    else{
        console.log("Access denied, Account Blocked")
    }
}
while(attempt<3)