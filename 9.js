//Напишіть приклад для 
// демонстрації функцій call, apply, bind.
const cat = {
    name: 'Vasya'
};

function greet(age, hobby) {
    console.log(`${this.name} age ${age} loves ${hobby}.`);
}

console.log("CALL:");
greet.call(cat, 5, "sleep"); 

console.log("APPLY:");
greet.apply(cat, [7, "to eat"]); 

console.log("BIND:");
const boundGreet = greet.bind(cat, 3); 
boundGreet("to hunt"); 