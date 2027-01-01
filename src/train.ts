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


function palindromCheck(soz: string): boolean {
  let teskari: string = "";

  for (let i = soz.length - 1; i >= 0; i--) {
    teskari = teskari + soz[i];
  }

  if (soz === teskari) {
    return true;
  } else {
    return false;
  }
}

console.log(palindromCheck("level")); 
console.log(palindromCheck("Engineering")); 

function calculateSumOfNumbers(arr: any[]) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "number") {
            sum = sum + arr[i];
        }
    }

    return sum;
}

console.log(calculateSumOfNumbers([25, "7", {son: 50}, false, 40]));





function objectToArray(obj: Record<string, number>): [string, number][] {
  const result: [string, number][] = [];

  for (const key in obj) {
    result.push([key, obj[key]]);
  }

  return result;
}

console.log(objectToArray({ a: 77, b: 90 }));


function hasProperty(obj, key) {
  return Object.hasOwn(obj, key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); 
console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));  

/* Project Standards:
   -Logging standards
   -Naming standards
      function, method, variable CAMEL case   goHome
      class => PASCAL                         MemberService
      folder, file => KEBAB
      css => SNAKE                            button_style

   -Error handling 

*/


/* 
Traditional API
Rest API
GraphQL API
....
*/


/** Traditional FD => BSSR  => EJS     (adminka)
 ** Modern FD      => SPA   => REACT   (user)
*/