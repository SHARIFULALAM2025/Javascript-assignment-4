function onlyCharacter(str) {
    // You have to write your code here
    if (typeof str !== 'string')  {
        return ` ${'Invalid'}`;
    };
    const character = str.replaceAll(' ', '').toUpperCase();
    return ` ${character}`
};
const data = "  h e llo wor   ld";
const result = onlyCharacter(data);
console.log(result);
