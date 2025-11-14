//Створіть функцію, яка приймає масив
//об’єктів як аргумент і повертає 
//новий масив об’єктів, де певна
//властивість написана з великої літери.
// Використовуйте стрілочну функцію.
const users = [
    { name: "Іван", city: "Київ" },
    { name: "Олена", city: "Львів" },
    { name: "Петро", city: "Одеса" }
];

const capitalizeProperty = (arr, key) => { 
    return arr.map(item => ({
        ...item, 
        [key]: item[key].toUpperCase()
    }));
};

const capitalizedUsers = capitalizeProperty(users, "name");
console.log(capitalizedUsers);