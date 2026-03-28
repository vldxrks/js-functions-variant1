// ==========================================
// Практична робота 4 - Варіант 1 (String Utilities)
// ==========================================

/**
 * 1. Перевірка паліндрому
 * Перевіряє, чи є рядок паліндромом, ігноруючи пробіли, регістр та розділові знаки.
 * @param {string} str - Вхідний рядок
 * @returns {boolean} Результат перевірки
 */
const isPalindrome = (str) => {
    // Обробка edge cases (null, undefined, не рядки)
    if (typeof str !== 'string' || !str) return false;
    
    // Видаляємо всі не-буквено-цифрові символи та переводимо в нижній регістр
    // Використовуємо Unicode property escapes (\p{L} для літер будь-якої мови, \p{N} для цифр)
    const cleanStr = str.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
    
    if (cleanStr.length === 0) return false;

    // Перевертаємо рядок і порівнюємо
    const reversedStr = cleanStr.split('').reverse().join('');
    return cleanStr === reversedStr;
};

/**
 * 2. Аналізатор слів
 * Підраховує загальну кількість слів, унікальних слів та найчастіше слово.
 * @param {string} str - Вхідний текст
 * @returns {Object} Об'єкт зі статистикою слів
 */
const countWords = (str) => {
    // Обробка edge cases
    if (typeof str !== 'string' || !str.trim()) {
        return { totalWords: 0, uniqueWords: 0, mostFrequent: null };
    }

    // Розбиваємо текст на масив слів (підтримка кирилиці та латиниці)
    const words = str.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    
    if (words.length === 0) {
        return { totalWords: 0, uniqueWords: 0, mostFrequent: null };
    }

    const wordCounts = {};
    let mostFrequent = words[0];
    let maxCount = 0;

    // Підрахунок частоти
    words.forEach(word => {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
        if (wordCounts[word] > maxCount) {
            maxCount = wordCounts[word];
            mostFrequent = word;
        }
    });

    return {
        totalWords: words.length,
        uniqueWords: Object.keys(wordCounts).length,
        mostFrequent: mostFrequent
    };
};

/**
 * 3. Обрізання рядка (Truncate)
 * Обрізає рядок до заданої довжини та додає суфікс, якщо рядок довший.
 * @param {string} str - Вхідний рядок
 * @param {number} max - Максимальна дозволена довжина
 * @param {string} [suffix='...'] - Суфікс (за замовчуванням '...')
 * @returns {string} Обрізаний рядок
 */
const truncate = (str, max, suffix = '...') => {
    // Обробка edge cases
    if (typeof str !== 'string') return '';
    if (max <= 0) return suffix;
    
    if (str.length <= max) {
        return str;
    }
    
    return str.slice(0, max) + suffix;
};

// ==========================================
// UNIT TESTS (Виведення в консоль)
// ==========================================
console.log("%c=== ЗАПУСК UNIT ТЕСТІВ (Функції) ===", "color: #8e44ad; font-weight: bold; font-size: 14px;");

const runTest = (testName, condition) => {
    if (condition) console.log(`✅ ${testName} - PASSED`);
    else console.error(`❌ ${testName} - FAILED`);
};

// 1. Тести для isPalindrome
console.log("\n--- isPalindrome Tests ---");
runTest("Normal English palindrome", isPalindrome("A man, a plan, a canal: Panama") === true);
runTest("Ukrainian palindrome", isPalindrome("Я несу гусеня") === true);
runTest("Not a palindrome", isPalindrome("Hello World") === false);
runTest("Edge case: null", isPalindrome(null) === false);
runTest("Edge case: empty string", isPalindrome("") === false);

// 2. Тести для countWords
console.log("\n--- countWords Tests ---");
const stats1 = countWords("Привіт світ, привіт JavaScript!");
runTest("Total words counting", stats1.totalWords === 4);
runTest("Unique words counting", stats1.uniqueWords === 3);
runTest("Most frequent word", stats1.mostFrequent === "привіт");
const statsEdge = countWords("   ...   ");
runTest("Edge case: no words", statsEdge.totalWords === 0 && statsEdge.mostFrequent === null);

// 3. Тести для truncate
console.log("\n--- truncate Tests ---");
runTest("Truncate normal string", truncate("Hello World", 5) === "Hello...");
runTest("String shorter than max", truncate("Hi", 5) === "Hi");
runTest("Custom suffix", truncate("JavaScript", 4, " ->") === "Java ->");
runTest("Edge case: negative max", truncate("Test", -2) === "...");
runTest("Edge case: not a string", truncate(12345, 3) === "");