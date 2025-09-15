const a = [1,2,3,4,5];
const b = [4,5,6,7,8];

function intersection(array1, array2){
  return array1.filter(value => array2.includes(value));
}
console.log(intersection(a,b));