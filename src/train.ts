console.log("Hello world!")


function getSquareNumbers(numbers: number[]) {
    return numbers.map((number) => {
        return {
            number: number,
            square: number ** 2
        };
    });
}

console.log(getSquareNumbers([1, 2, 3]));
