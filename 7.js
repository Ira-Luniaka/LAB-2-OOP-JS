//Створіть функцію, яка приймає масив текстових 
// фрагментів як аргумент і повертає нову функцію, 
// яка приймає текстовий фрагмент як аргумент
//  і повертає логічне значення, яке вказує, чи існує
//  текстовий фрагмент у вихідному масиві.
function createSearcher(sourceArray) {
    return function(textFragment) {
        return sourceArray.includes(textFragment);
    };
}

const words = ["apple", "banana", "orange", "grape"];
const searchWord = createSearcher(words); 

console.log("Шукаємо 'banana':", searchWord("banana"));
console.log("Шукаємо 'kiwi':", searchWord("kiwi"));