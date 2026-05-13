let num = 153;
let digit;
let sum=0

while(num>0)
{
    digit =num%10;
    sum += digit ** 3;
    num= Math.floor(num/10);
}
console.log(sum)