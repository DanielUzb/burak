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