//Створіть функцію, яка повертає об’єкт з двома 
// методами: increment і getValue. Метод increment
//  має збільшувати значення, яке
//  зберігається в замиканні, 
// а метод getValue має повертати поточне значення
function createCounter(initialValue = 0) {
    let count = initialValue;
    return {
        increment: function() {
            count++;
        },
        getValue: function() {
            return count;
        }
    };
}
const counter1 = createCounter(5);
const counter2 = createCounter(100);
console.log("Counter 1 Start:", counter1.getValue());
counter1.increment();
console.log("Counter 1 After Increment:", counter1.getValue());
console.log("Counter 2 Value :", counter2.getValue());