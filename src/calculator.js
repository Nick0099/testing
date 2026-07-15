function calculator(fst,scn,opr){
    switch(opr){
        case 'add':
            return fst + scn;
            break;
        case 'sub':
            return fst - scn;
            break;
        case 'div':
            return fst / scn;
            break;
        case 'mul':
            return fst * scn;
            break;
        default:
            console.log('invalid input')
    }
}
export default calculator;
