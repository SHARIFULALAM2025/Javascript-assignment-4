function totalFine(fare) {
    // You have to write your code here
    if ((typeof fare !== 'number')||(fare <= 0)) {
        return ` ${'Invalid'}`;
    };
    const fareRate = (fare * 20) / 100;
    const additionalFine = 30;
    const fine = fare + fareRate + additionalFine;
    return ` ${fine}`;

};
const num = "Gorib tai ticket katinai";
const result = totalFine(num);
console.log(result);

