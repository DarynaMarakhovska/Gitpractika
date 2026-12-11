function getRandomInt(min,max) {
    return Math.floor(Math.random()*(max - min +1)) +min;
}

function checkProbabilityTheory(count) {
    if (!count || count <= 0) {
        console.log("Число больше 0");
        return;
    }
let evenCount = 0;
let oddCount = 0;

for (let i = 1; i <= count; i++) {
 const number = getRandomInt(100, 1000);

if (number % 2 === 0) {
    evenCount++;
} else {
    oddCount++;
}
}
const evenPercent = (evenCount / count) * 100;
const oddPercent = (oddCount / count) * 100;

console.log("Количество сгенерированных чисел: " + count);
console.log("Парные числа:" + evenCount);
console.log("Непарные:" + oddCount);
console.log(`Процент парных к непарным:${evenPercent}% /${oddPercent}%`);
}
checkProbabilityTheory(1000);