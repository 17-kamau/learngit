
/*9. Simple ATM / M-Pesa Simulator
The program shows a menu in a loop: 1. Check Balance, 2. Deposit, 3. Withdraw, 4. Exit.
 The user starts with a balance, for example KSh 1,000. 
 Depositing adds money, withdrawing subtracts money only if there is enough balance,
and the program keeps running until the user chooses Exit. */
let balance=1000;
let option;
do{
    option=Number(prompt("Select a Transaction \n1.Check Balance \n2.Deposit \n3.Withdraw \n4.exit"))
    if(option===1){
        console.log(`Your Balance is: ${balance}`)
    }
    else if(option===2){
        const deposit=Number(prompt("Enter Amount to deposit"))
        if(deposit>0){
        console.log(`Your New Balance is: ${balance+deposit}`)
         balance+=deposit
        }
        else{
            console.log("Enter a valid amount")
        }
    }
    else if(option===3){
        const withdraw=Number(prompt("Enter amount to withdraw"))
if(withdraw<=0){
    console.log("invalid Amount")
}
else{
        if(balance>=withdraw){
            console.log(`Your withdrawal was successful, New balance is ${balance-withdraw}`)
            balance-=withdraw
        }
        else{
            console.log(`Your Account Balance is low ${balance}`)
        } 
    }}
    else if (option===4){
        console.log("Thank you for using our ATM")
    }
    else{
        console.log('Invalid Option')
    }
}
while(option!==4)