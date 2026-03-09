function initVKBridge() {
    if (window.vkBridge) {
        vkBridge.send('VKWebAppInit', {});
    }
}

function checkAnswer(selectedAnswer) {
    const correctAnswer = 'JavaScript';
    const resultDiv = document.getElementById('result');

    if (selectedAnswer === correctAnswer) {
        resultDiv.innerHTML = '<p style="color: green;">Правильно! Молодец!</p>';
    } else {
        resultDiv.innerHTML = `<p style="color: red;">Неверно! Правильный ответ: ${correctAnswer}</p>`;
    }

    // Отправка события в VK (опционально)
    if (window.vkBridge) {
        vkBridge.send('VKWebAppSendEvent', {
            event_type: 'quiz_answer',
            event_data: {
                answer: selectedAnswer,
                is_correct: selectedAnswer === correctAnswer
            }
        });
    }
}

// Инициализация VK Bridge при загрузке страницы
document.addEventListener('DOMContentLoaded', initVKBridge);
