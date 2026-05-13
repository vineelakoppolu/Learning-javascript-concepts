let str= "helloaa"
let count = 0
let vowelstring ="";
let nonrepeat="";
let conson ="";

for (let ch of str)
{
    if("aeiou".includes(ch))
    {
     count+=1
     console.log(ch)
     vowelstring+=ch;
    }
    else{
        conson+=ch;
    }
}
console.log(conson)
console.log(count)
console.log(vowelstring)
for (ch2 of vowelstring){
   if(!nonrepeat.includes(ch2))
    nonrepeat+=ch2;
}
console.log(nonrepeat)


