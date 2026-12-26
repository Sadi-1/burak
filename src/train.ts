console.log("Hello world!")


// function getSquareNumbers(numbers: number[]) {
//     return numbers.map((number) => {
//         return {
//             number: number,
//             square: number ** 2
//         };
//     });
// }

// console.log(getSquareNumbers([1, 2, 3]));


function palindromCheck(str: string): boolean {
    return str === str.split("").reverse().join("");
}

console.log(palindromCheck("dad")); // true
console.log(palindromCheck("son")); // false
console.log(palindromCheck("level")); // true


/* Project Standarts:
    -Logging standarts
    - Naming standarts
    - function method variable 
        class => PASCAL 
        folder => KEBAB
        css => SNAKE

   -Error handling
    
*/