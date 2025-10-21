//problem1 Sum of two Number
function calculateSum(num1,num2){
    return num1 + num2;
}
//problem 2 Check even
function isEven(num){
    if (num%2===0){
        return true;
    }
    return false;
}
//problem-3 Find Maximum of an array
function findMax(arr){
    return Math.max(...arr);
}
// probelm-4 reverse String
function reverseString(str){
    return [...str].reverse().join('');
}
// probelm-5 Filter odd Number 
function filterOddNumber(arr){
    let filterArr = arr.filter((value)=>value%2===1);
    return filterArr;
}
// problem-6 Sum of an array
function sumArray(arr){
    let sum = 0;
    arr.forEach((value)=>sum+=value);
    return sum;
}
// problem-7 sorting array 
function sortArray(arr){
    return arr.sort((a,b)=> a-b);
}
// problem-8 Capitalize first letter
function capitalizeFirstLetter(str){
    return str.charAt(0).toUpperCase() + str.slice(1);
}
// Invoke function
console.log(calculateSum(3,4));
console.log(isEven(3));
console.log(isEven(4));
console.log(findMax([4,5,15,20]));
console.log(filterOddNumber([15,17,19,20,22,24]));
console.log(sumArray([2,34,27,22]));
console.log(sortArray([4,7,12,3,5]));
console.log(capitalizeFirstLetter('hello'));
