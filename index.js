//class 1 (Working with the browser)
console.log("Hello, JavaScript!")
//class 2 (Assigning variables)
const name="Zephaniah Kamau";
let age=20;
let isEnrolled=true;
//class 3 (Variables/Data Types)
console.log(`Name: ${name}, Age: ${age}, Enrolled: ${isEnrolled}`);
const phoneName="SamsungS24";
console.log(`Phone Name: ${phoneName} type: ${typeof phoneName}`);
let price=25000;
console.log(`Price: ${price} type: ${typeof price}`);
let rating=4.6;
console.log(`Rating: ${rating} type: ${typeof rating}`);
const isAvailable=true;
console.log(`Is Available: ${isAvailable} type: ${typeof isAvailable}`);   
let discountCode=null;
console.log(`Discount Code: ${discountCode} type: ${typeof discountCode}`);
//class 4 (Operaters)
const priceSamsungS21=25000;
const quantitySamsungS21=1;
const S21Totals=priceSamsungS21*quantitySamsungS21;
const priceSamsungS20=25000;
const Quantity_Samsung_s20=1;
const S20Totals=priceSamsungS20*Quantity_Samsung_s20;
const IphoneCasePrice=1500;
const IphoneCaseQuantity=1;
const IphoneTotals=IphoneCasePrice*IphoneCaseQuantity;
const deliveryCost=300;
const allTotals=S21Totals+S20Totals+IphoneTotals+deliveryCost;
console.log(allTotals)
console.log(allTotals>50000)
console.log(`S21: ${S21Totals} S20: ${S20Totals} Iphone: ${IphoneTotals} Delivery: ${deliveryCost} `)
//class 5 (Conditional Statements)
const marks=105;
if (marks>100 || marks<0){
    console.log("Invalid Marks")
}
else if(marks>=80){
    console.log("A")
}
else if(marks>=70){
    console.log("B")
}
else if(marks>=60){
    console.log("C")
}
else if (marks>=50){
    console.log("D")
}
else{
    console.log("F")
}
const option=2;
 switch (option){
 case 1:
 console.log("Checking Balance")
 break
 case 2:
    console.log("Enter withdrawal amount")
    break
    case 3:
        console.log("Enter deposit amount")
        break
        case 4:
            console.log("Thank you for using our ATM")
            break
            default:
                console.log("Invalid Option")
                break
 }
//class 6(loops)
let i;
for(i=1;i<=10;i++){
    console.log(i);
}
let k;
for(k=2;k<=20;k++){
    if(k%2===0){
        console.log(k);
    }
}
let j=5;
while(j>=1){
    console.log(j)
    j--
}
console.log("Blast off")
let x,y;
for(x=1;x<=5;x++){
    for(y=1;y<=5;y++){
    console.log(`${x}*${y}=${x*y}`)
    }
}