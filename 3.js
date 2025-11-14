//Своріть функцію callWithContext як приймає
//  об’єкт та функцію коллбек яка викликається
//  з контекстом пережаного обєкта. Викличте
//  цю функцію з об’єктом person з полями ім’я 
// та вік та функцією яка виведе в консоль
//  ‘Today is ${date }! Happy birthday ${name}.
function callWithContext(context, callback) {
    callback.call(context);
}
const person = {
    name: "Iryna",
    age: 18
};
function birthdayGreeting() {
    const date = new Date().toLocaleDateString();
    console.log(`Today is ${date}! Happy birthday ${this.name}. ${this.age}!`);
}

callWithContext(person, birthdayGreeting);