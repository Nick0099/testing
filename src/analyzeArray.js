function analyzeArray(arr){
    var sum = 0
    var max = arr[0]
    var min = arr[0]
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
        if(arr[i] < min){ min = arr[i]; }
        else if(arr[i] > max){max = arr[i]; }
    }
    var avg = sum/arr.length
    var object = {
        "average" : avg,
        "min" : min,
        "max" : max,
        "length" : arr.length
    }
    return object 
}
export default analyzeArray