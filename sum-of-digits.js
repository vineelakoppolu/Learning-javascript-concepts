let number = 125;
count =0;


// for (let ch of number.toString()){
//     count+=Number(ch)
// }
// console.log(count)


while(number>0){
    count+=number%10;
    number = Math.floor(number/10)
}
console.log(count)

