

function squareSum(numbers){
  let adal=0;
  for(let a of numbers){
    adal+=a*a;
  }
  return adal
}

console.log(squareSum([1,2])) // 5
console.log(squareSum([0, 3, 4, 5])) // 50
console.log(squareSum([])) // 0


// https://www.codewars.com/kata/515e271a311df0350d00000f