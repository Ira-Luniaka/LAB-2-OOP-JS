//Створіть функцію getGreeting яка приймає
//  ім’я та повертає текстовий фрагмент
//  типу ‘Hello name’. Зробіть щоб функція
//  зберігала значення останнього виклику
//  та якщо викликана знову з таким же 
// аргументом – повертала кешоване значення.
function createGreetingCacher() {
    let lastArgument = null; 
    let lastResult = null;

    return function getGreeting(name) {
        if (name === lastArgument) {
            console.log(`Повернення кешованого привітання для: ${name}`);
            return lastResult;
        }

        const greeting = `Hello ${name}`;
        
        lastArgument = name;
        lastResult = greeting;

        console.log(`Обчислення та кешування для: ${name}`);
        return greeting;
    };
}

const getGreeting = createGreetingCacher();

console.log(getGreeting("Анна"));  
console.log(getGreeting("Петро"));
console.log(getGreeting("Петро"));
console.log(getGreeting("Анна"));