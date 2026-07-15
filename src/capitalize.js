function capitalize(str){
    const fl = str[0].toUpperCase();
    const rem = str.slice(1);
    return fl+rem;
}
export default capitalize;