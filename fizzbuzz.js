/**5. FizzBuzz*
The program prints numbers from 1 to 100. For multiples of 3 it prints `Fizz` instead, 
for multiples of 5 it prints `Buzz`, and for multiples of both it prints `FizzBuzz`.
Example output starts: `1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz...`
*/
for(let i=1;i<=100;i++){
        if(i%3===0 && i%5===0){
        console.log("FizzBuzz")
        continue
    }
    else if(i%3===0){
        console.log("Fizz")
        continue
    }
    else if(i%5===0){
        console.log("Buzz")
        continue
    }
    console.log(i)
}