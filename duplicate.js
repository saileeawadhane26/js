let arr = [1,2,3,4,4,5,6,6,7,8,9];
function removeDuplicate(arr){
  return [...new Set (arr)];

}
const uniqueArr = removeDuplicate(arr);
console.log(uniqueArr)