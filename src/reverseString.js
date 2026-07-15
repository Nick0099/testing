function reverseString(str){
    var newstr = ""
for(let i = str.length-1; i >= 0 ; --i){
    newstr += str[i];
}
return newstr;
}
export default reverseString;
