//Створіть функцію яка
//  кешує останній виклик на 10 секунд.
function cacheLastCallFor10Seconds(fn) {
    let lastResult = null;
    let lastArgs = [];
    let cacheTime = 0;
    const CACHE_DURATION = 10000;
    return function(...args) {
        const now = Date.now();
        const isSameArgs = JSON.stringify(args) === JSON.stringify(lastArgs);
        const isCacheValid = now - cacheTime < CACHE_DURATION && isSameArgs;
        if (isCacheValid) {
            console.log(`\n Повернення кешованого результату для ${fn.name || 'анонімна'}.`);
            return lastResult;
        }
        console.log(`\n Обчислення нового результату для ${fn.name || 'анонімна'}.`);
        
        const result = fn(...args);
        lastResult = result;
        lastArgs = args;
        cacheTime = now;
        return result;
    };
}
function calculateExpensive(a, b) {
    console.log(`Виконую обчислення: ${a} + ${b}`);
    return a + b;
}
const cachedCalculate = cacheLastCallFor10Seconds(calculateExpensive);

console.log("Result 1:", cachedCalculate(2, 3)); 
console.log("Result 2:", cachedCalculate(2, 3)); 
console.log("Result 3:", cachedCalculate(1, 1)); 