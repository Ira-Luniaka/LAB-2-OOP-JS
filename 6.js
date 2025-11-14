//Створіть функцію, яка приймає число
//  як аргумент і повертає функцію,
//  яка приймає інше число як аргумент 
// і повертає суму двох чисел. Перевірте функцію, 
// викликавши її з різними номерами.
function add(a) {
    return function(b) {
        return a + b;
    };
}

console.log("add(10)(5):", add(10)(5));

const addFive = add(5);

console.log("addFive(3):", addFive(3)); 
console.log("addFive(10):", addFive(10));