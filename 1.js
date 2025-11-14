//Створіть функцію average, яка знаходить 
// середнє значення із довільного числа аргументів,
//  використайте spread … оператор.
function average(...numbers) {
    if (numbers.length === 0) {
        return 0;
    }

    const sum = numbers.reduce((accumulator, currentNumber) => {
        return accumulator + currentNumber;
    }, 0);

    return sum / numbers.length;
}

console.log(average(10, 20, 34, 23, 45, 65, 87));
console.log(average(0))