function totalFine(fare) {
    if ((typeof fare !== 'number') || (fare <= 0)) {
        return ` ${'Invalid'}`;
    };
    const fareRate = (fare * 20) / 100;
    const additionalFine = 30;
    const fine = fare + fareRate + additionalFine;
    return ` ${fine}`;
}

function onlyCharacter(str) {
    if (typeof str !== 'string') {
        return ` ${'Invalid'}`;
    };
    const character = str.replaceAll(' ', '').toUpperCase();
    return ` ${character}`
}


function bestTeam(player1, player2) {
    if ((typeof player1 != 'object') || (typeof player2 != 'object')) {
        return ` ${'Invalid'}`;
    };
    const team = player1.foul + player1.cardY + player1.cardR;
    const team1 = player2.foul + player2.cardY + player2.cardR;
    if (team < team1) {
        return ` ${player1.name}`
    } else if (team == team1) {
        return ` ${'Tie'}`;
    }
    return ` ${player2.name}`
}



function isSame(arr1, arr2) {
    if ((!Array.isArray(arr1)) || (!Array.isArray(arr2))) {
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
}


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
        finalScore: avg,
        pass: pass,
        fail: fail,
    }
    return result;
}