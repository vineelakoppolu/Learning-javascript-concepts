let num = 123434
let digit;
let rev=0
//  while(num>0){
//     digit =num%10;
//      rev = rev *10 +digit
//      num = Math.floor(num/10)
//  }
//  console.log(rev)

let result = num.toString().split("").reverse().join("")
console.log(result)