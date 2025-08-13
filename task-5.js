function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return ` ${'Invalid'}`
    }
    let count = 0;
    let passed = [];
    let failed = [];
    for (const element of marks) {
        count += element;
        if (element >= 40) {
            passed.push(element);
        } else {
            failed.push(element);
        }
        
    };
    let avg = Math.round(count / marks.length);
    if (isNaN(avg)) avg = 0;
    const pass = passed.length;
    const fail = failed.length;

    let result = {
        finalScore:avg,
        pass:pass,
        fail:fail,
    }
    return result;
    
};
const data = [];
const result1 = resultReport(data);
console.log(result1);

