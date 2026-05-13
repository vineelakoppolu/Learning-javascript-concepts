let str =" I Love Programming jkkejnfkrngtr"
let word = str.split(" ")
let longword="";

for (let ch of word){
    if (ch.length>longword.length){
        longword=ch;
    }
}
console.log(longword)