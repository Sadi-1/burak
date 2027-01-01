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


// function palindromCheck(str: string): boolean {
//     return str === str.split("").reverse().join("");
// }

// console.log(palindromCheck("dad")); // true
// console.log(palindromCheck("son")); // false
// console.log(palindromCheck("level")); // true

/* Project Standarts:
    -Logging standarts
    - Naming standarts
    - function method variable 
        class => PASCAL 
        folder => KEBAB
        css => SNAKE

   -Error handling

   Traditional Api 
   Rest Api 
   GraphQL Api
   ...
*/

/*
    Traditional FD => SSR => BSSR
    Modern FD => SPA => REACT
*/


// function calculateSumOfNumbers(arr: any[]): number {
//     let sum: number = 0;

//     for (let value of arr) {
//         if (typeof value === "number") {
//             sum += value;
//         }
//     }

//     return sum;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));

// MITASK-P
// function objectToArray(obj: object): [string, any][] {
//     return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));


//MITASK-Q
function hasProperty(obj: object, str: string): boolean {
    return obj.hasOwnProperty(str);
}

console.log(hasProperty({name: "BMW", model: "M3"}, "model")); // true
console.log(hasProperty({name: "BMW", model: "M3"}, "year")); // false