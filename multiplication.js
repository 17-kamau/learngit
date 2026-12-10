/*4. Multiplication Table Generator
The user enters a number. The program prints its multiplication table from 1 to 10, or 1 to 12.
Example for 5:
5 x 1 = 5
5 x 2 = 10*/
let i=prompt("Enter your OuterLoop Number to Execute")
let j=prompt("Enter your InnerLoop Number to execute")
const outerNumber=Number(i)
const innerNumber=Number(j)
for(i=1;i<=outerNumber;i++){
    for(j=1;j<=innerNumber;j++){
        console.log(`${i} * ${j} = ${i*j}`)
    }
}
