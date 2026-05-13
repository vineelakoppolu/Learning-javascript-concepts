// let str="programming"
// let result ="";

// for(let ch of str){
//     if(str.indexOf(ch) === str.lastIndexOf(ch)){
//          result =ch;
//     }}
//     console.log(result)


let str = "programming";

for (let ch of str) {
  if (str.indexOf(ch) === str.lastIndexOf(ch)) {
    console.log(ch);
    break;
  }
}

