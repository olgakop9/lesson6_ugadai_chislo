'use strict';

const gameBot = (function() {
  
    const secretNumber = Math.floor(Math.random() * 100) + 1;
    
    console.log(`[DEBUG] Загаданное число: ${secretNumber}`); // Для тестирования
    
    // Рекурсивная функция для игры
    function playGame() {
        const userInput = prompt('Угадай число от 1 до 100');
        
        // Если пользователь нажал "Отмена"
        if (userInput === null) {
            alert('Игра окончена');
            return;
        }
        
        // Преобразуем ввод в число
        const userNumber = parseInt(userInput);
        
        // Проверяем, является ли ввод числом
        if (isNaN(userNumber) || userInput.trim() === '') {
            alert('Введи число!');
            playGame(); // Рекурсивный вызов
            return;
        }
        
        // Проверяем диапазон
        if (userNumber < 1 || userNumber > 100) {
            alert('Число должно быть от 1 до 100!');
            playGame(); // Рекурсивный вызов
            return;
        }
        
        // Сравниваем с загаданным числом
        if (userNumber === secretNumber) {
            alert('Поздравляю, Вы угадали!!!');
            return; // Завершаем рекурсию
        } else if (userNumber > secretNumber) {
            alert('Загаданное число меньше');
        } else {
            alert('Загаданное число больше');
        }
        
        // Рекурсивный вызов для следующей попытки
        playGame();
    }
    
    // Возвращаем функцию для запуска игры
    return playGame;
})();

// Запуск игры
gameBot();