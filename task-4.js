function isSame(arr1, arr2) {
    if ((!Array.isArray(arr1))||(!Array.isArray(arr2))) {
        return ` ${'Invalid'}`
    };

    if (arr1.length !== arr2.length) {
        return false;
    }
   for (let index = 0; index < arr1.length; index++) {
       
    if (arr1[index] !== arr2[index]) {
        return false;
     
    }
    
    }
    return true;
};
const data1 = { data: [2, 5, 6] };
const data2 = [2, 5, 6]
const result = isSame(data1, data2);
console.log(result);

//[1 , 4 , 5], [1 , 4 , 5]
//[2 , 5 , 6] ,256
//{data: [2 , 5 , 6] } , [2 , 5 , 6]