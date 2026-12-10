/*The user enters marks out of 100. The program prints the grade: A, B, C, D, or F.
Example: Input 85 → Output: Grade: B*/
const marks=prompt("Enter your marks")
const grade=Number(marks)
if (grade>100||grade<0){
    console.log("Invalid marks")
}
else{

 if(grade>=85){
    console.log(`Your marks are ${grade} \nCongrats you passed: \nGrade A`)
}
else if(grade>=70){
    console.log("Grade B")
}
else if(grade>=60){
    console.log("Grade C")
}
else if(grade>=50){
    console.log("Grade D")
}
else{
    console.log(`You failed: ${grade} \nImprove your marks \nGrade F `)
}}
