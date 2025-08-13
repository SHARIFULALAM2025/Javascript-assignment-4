function Team(player1, player2) {
    
    if ((typeof player1 != 'object') || (typeof player2 !='object')) {
        return ` ${'Invalid'}`;
    };
    const team = player1.foul + player1.cardY + player1.cardR;
    const team1 = player2.foul + player2.cardY + player2.cardR;
    if (team < team1) {
        return` ${player1.name}`
    } else if (team == team1) {
        return ` ${'Tie'}`;
    } 
    return ` ${player2.name}`
};
const data1 = { name: "Germany", foul: 10, cardY: 1, cardR: 1 }
const data2 = "France"

const result = Team(data1, data2);
console.log(result);

