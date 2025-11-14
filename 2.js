//Створіть функцію values(f, low, high),
//яка повертає масив значень [f(low), f(low + 1), ..., f(high)].
function square(x) {
    return x * x;
}

function values(f, low, high) {
    const results = [];
    for (let i = low; i <= high; i++) {
        results.push(f(i));
    }
    return results;
}

console.log(values(square, 2, 4));