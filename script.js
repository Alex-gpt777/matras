// Quiz Data
const quizData = [
    {
        question: "Какой у вас тип бизнеса?",
        options: ["Магазин мебели", "Интернет-магазин", "Отель / Хостел", "Другое"]
    },
    {
        question: "Планируемый объем закупок?",
        options: ["Пробная партия", "до 10 шт в месяц", "от 50 шт в месяц"]
    },
    {
        question: "Нужна ли доставка?",
        options: ["Да, нужна", "Самовывоз со склада"]
    }
];

let currentStep = 0;
const answers = {};

function initQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;
    renderStep();
}

function renderStep() {
    const container = document.getElementById('quiz-container');
    const data = quizData[currentStep];

    if (currentStep < quizData.length) {
        container.innerHTML = `
            <div class="quiz-step" style="animation: fadeIn 0.5s ease">
                <div class="quiz-progress">Шаг ${currentStep + 1} из ${quizData.length}</div>
                <h4 class="quiz-question">${data.question}</h4>
                <div class="quiz-options">
                    ${data.options.map(opt => `
                        <button class="quiz-opt-btn" onclick="selectOption('${opt}')">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        renderFinalForm();
    }
}

function selectOption(val) {
    answers[`step_${currentStep}`] = val;
    currentStep++;
    renderStep();
}

function renderFinalForm() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = `
        <div class="quiz-final" style="animation: fadeIn 0.5s ease">
            <h4 style="text-align: center; margin-bottom: 20px">Почти готово! Оставьте телефон для получения расчета</h4>
            <form class="lead-form" onsubmit="handleFinalSubmit(event)">
                <input type="tel" id="quiz-phone" placeholder="Ваш телефон" required style="width: 100%; padding: 15px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 4px;">
                <button type="submit" class="btn btn-primary btn-block">Получить индивидуальные условия</button>
            </form>
        </div>
    `;
}

function handleFinalSubmit(e) {
    e.preventDefault();
    const phone = document.getElementById('quiz-phone').value;
    alert(`Спасибо! Мы получили ваши данные: \nБизнес: ${answers.step_0}\nОбъем: ${answers.step_1}\nДоставка: ${answers.step_2}\nТелефон: ${phone}\n\nМенеджер свяжется с вами в течение 15 минут.`);
}

// Modal logic
function openModal(type) {
    alert(`Здесь откроется форма для: ${type}`);
}

// Global Init
document.addEventListener('DOMContentLoaded', () => {
    initQuiz();
    
    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission handlers
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        if (form.onsubmit) return;
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Заявка успешно отправлена! Ожидайте звонка.');
            form.reset();
        });
    });
});

// Animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .quiz-progress { font-size: 13px; color: var(--accent); font-weight: 700; margin-bottom: 10px; text-transform: uppercase; }
    .quiz-question { font-size: 1.5rem; margin-bottom: 30px; }
    .quiz-options { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
    @media (max-width: 600px) { .quiz-options { grid-template-columns: 1fr; } }
    .quiz-opt-btn { 
        padding: 20px; 
        background: #fff; 
        border: 2px solid #eee; 
        border-radius: 8px; 
        cursor: pointer; 
        font-family: inherit; 
        font-size: 1rem; 
        font-weight: 500; 
        transition: all 0.2s; 
    }
    .quiz-opt-btn:hover { border-color: var(--accent); background: var(--light); }
`;
document.head.appendChild(style);
