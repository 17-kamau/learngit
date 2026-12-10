
/*9. Simple ATM / M-Pesa Simulator
The program shows a menu in a loop: 1. Check Balance, 2. Deposit, 3. Withdraw, 4. Exit.
 The user starts with a balance, for example KSh 1,000. 
 Depositing adds money, withdrawing subtracts money only if there is enough balance,
and the program keeps running until the user chooses Exit. */
let balance=1000;
let deposit;
let withdraw;
let option;
do{
    option=Number(prompt("Select a Transaction \n1.Check Balance \n2.Deposit \n3.Withdraw \n4.exit"))
    if(option===1){
        console.log(`Your Balance is: ${balance}`)
        break
    }
    else if(option===2){
        deposit=Number(prompt("Enter Amount to deposit"))
        console.log(`Your New Balance is: ${balance+deposit}`)
        break
    }
    else if(option===3){
        withdraw=Number(prompt("Enter amount to withdraw"))
        if(balance>=withdraw){
            console.log("Your withdrawal was successful")
        }
        else{
            console.log(`Your Account Balance is low ${balance}`)
        } 
        break
    }
    else{
        console.log("Welcome Back")
    }
}
while(option!==4)