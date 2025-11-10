// Функция для вывода массива в виде списка на страницу
function renderList(array) {
    // Используем map для формирования элементов списка с шаблонными строками
    const listItems = array.map(item => `<li>${item}</li>`).join('');

    // Формируем HTML списка с использованием шаблонных строк
    const listHTML = `<ul>${listItems}</ul>`;

    // Выводим на страницу
    document.body.innerHTML += listHTML;
}


// Примеры использования:

// Пример 1: Массив городов
const cities = ['hello', 'world', 'Kiev', 'Kharkiv', 'Odessa', 'Lviv'];
console.log('Массив 1:', cities);
renderList(cities);

// Пример 2: Смешанный массив
const mixed = ['1', '2', '3', 'sea', 'user', 23];
console.log('Массив 2:', mixed);
renderList(mixed);

// Пример 3: Другие данные
const fruits = ['Яблоко', 'Банан', 'Апельсин', 'Груша', 'Киви'];
console.log('Массив 3:', fruits);
renderList(fruits);
