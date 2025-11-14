//Створіть функцію яка приймає коллбек –
//  викликає його з переданими аргументами
//  та виводить в консоль ім’я функції, 
// аргументи та час коли функція викликана.
function multiplication(a, b) {
    return a * b;
}
function logAndCall(callback, ...args) {
    const timestamp = new Date().toISOString();
    const funcName = callback.name;
    
    console.log(`Час: ${timestamp}`);
    console.log(`Функція: ${funcName}`);
    console.log(`Аргументи: [${args.join(', ')}]`);

    const result = callback(...args);
    
    console.log(`Результат: ${result}`);
    console.log("-----------------------------------------");
    return result;
}

logAndCall(multiplication, 5, 8);
logAndCall((a) => a + 10, 20); 