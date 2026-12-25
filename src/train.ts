function getSquareNumbers(numbers: number[]) {
    let result: { number: number; square: number }[] = [];

    for (let i = 0; i < numbers.length; i++) {
        let obj = {
            number: numbers[i],
            square: numbers[i] * numbers[i]
        };

        result.push(obj);
    }

    return result;
}

console.log(getSquareNumbers([1, 2, 3])); 