// Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Popup Functions
function showPopup(popupId) {
    const popup = document.getElementById(popupId);
    if (popup) {
        popup.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closePopup(popupId) {
    const popup = document.getElementById(popupId);
    if (popup) {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close popup when clicking outside
document.querySelectorAll('.popup').forEach(popup => {
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            closePopup(popup.id);
        }
    });
});

// Trading Education Content
const tradingStrategies = {
    basic: {
        title: "Strategi Trading Dasar",
        content: `
            <h3>1. Trend Following</h3>
            <p>Mengikuti arah trend pasar yang sedang berlangsung. Beli saat harga naik, jual saat harga turun.</p>
            
            <h3>2. Support & Resistance</h3>
            <p>Mengidentifikasi level-level penting dimana harga cenderung berbalik arah.</p>
            
            <h3>3. Risk Management</h3>
            <p>Selalu gunakan stop loss dan jangan risk lebih dari 2% dari modal per trade.</p>
        `
    },
    advanced: {
        title: "Strategi Trading Lanjutan",
        content: `
            <h3>1. Price Action</h3>
            <p>Analisis pergerakan harga murni tanpa indikator, menggunakan pola candlestick dan chart patterns.</p>
            
            <h3>2. Fibonacci Retracement</h3>
            <p>Menggunakan level Fibonacci untuk mengidentifikasi potential reversal points.</p>
            
            <h3>3. Multiple Time Frame Analysis</h3>
            <p>Analisis dari timeframe besar ke kecil untuk konfirmasi entry yang lebih akurat.</p>
        `
    }
};

function showStrategy(strategyType) {
    const strategy = tradingStrategies[strategyType];
    const popupContent = `
        <div class="popup-content">
            <span class="close" onclick="closePopup('strategyPopup')">&times;</span>
            <h3>${strategy.title}</h3>
            <div class="education-content">
                ${strategy.content}
            </div>
        </div>
    `;
    
    const popup = document.getElementById('strategyPopup');
    if (popup) {
        popup.innerHTML = popupContent;
        popup.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Quiz System
const quizQuestions = [
    {
        question: "Apa yang dimaksud dengan 'Stop Loss' dalam trading?",
        options: [
            "Target profit yang ingin dicapai",
            "Batasan kerugian maksimal yang ditetapkan",
            "Strategi untuk menambah posisi",
            "Indikator teknikal untuk analisis"
        ],
        correct: 1
    },
    {
        question: "Apa fungsi dari Support Level?",
        options: [
            "Level dimana harga cenderung turun",
            "Level dimana harga cenderung naik kembali",
            "Level untuk take profit",
            "Indikator volume trading"
        ],
        correct: 1
    },
    {
        question: "Berapa persen maksimal risk yang disarankan per trade?",
        options: [
            "5% dari modal",
            "10% dari modal", 
            "2% dari modal",
            "Tidak ada batasan"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    
    if (currentQuestion >= quizQuestions.length) {
        showQuizResult();
        return;
    }
    
    const question = quizQuestions[currentQuestion];
    let optionsHTML = '';
    
    question.options.forEach((option, index) => {
        optionsHTML += `
            <div class="quiz-option" onclick="selectOption(${index})">
                ${option}
            </div>
        `;
    });
    
    quizContainer.innerHTML = `
        <div class="quiz-question">
            <h3>Pertanyaan ${currentQuestion + 1}/${quizQuestions.length}</h3>
            <p>${question.question}</p>
        </div>
        <div class="quiz-options">
            ${optionsHTML}
        </div>
        <button onclick="nextQuestion()" class="cta-button">Lanjut</button>
    `;
}

function selectOption(optionIndex) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[optionIndex].classList.add('selected');
}

function nextQuestion() {
    const selectedOption = document.querySelector('.quiz-option.selected');
    if (!selectedOption) {
        alert('Pilih jawaban terlebih dahulu!');
        return;
    }
    
    const selectedIndex = Array.from(document.querySelectorAll('.quiz-option')).indexOf(selectedOption);
    if (selectedIndex === quizQuestions[currentQuestion].correct) {
        score++;
    }
    
    currentQuestion++;
    loadQuiz();
}

function showQuizResult() {
    const quizContainer = document.getElementById('quizContainer');
    const percentage = Math.round((score / quizQuestions.length) * 100);
    
    quizContainer.innerHTML = `
        <div class="quiz-result">
            <h3>Hasil Quiz</h3>
            <p>Skor Anda: ${score}/${quizQuestions.length}</p>
            <p>Persentase: ${percentage}%</p>
            <p>${percentage >= 70 ? 'Selamat! Anda memahami materi dengan baik.' : 'Belajar lagi ya! Practice makes perfect.'}</p>
            <button onclick="restartQuiz()" class="cta-button">Coba Lagi</button>
        </div>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuiz();
}

// Contact Form Validation
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name) {
        alert('Nama harus diisi!');
        return false;
    }
    
    if (!email) {
        alert('Email harus diisi!');
        return false;
    }
    
    if (!email.includes('@')) {
        alert('Format email tidak valid!');
        return false;
    }
    
    if (!message) {
        alert('Pesan harus diisi!');
        return false;
    }
    
    alert('Pesan berhasil dikirim! Terima kasih atas kontribusi Anda.');
    return true;
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Page Load Animation
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.feature-card, .member-card');
    elements.forEach((element, index) => {
        element.style.animation = `slideIn 0.6s ease ${index * 0.2}s forwards`;
        element.style.opacity = '0';
    });
});

// Initialize quiz if on quiz page
if (window.location.pathname.includes('quiz.html')) {
    document.addEventListener('DOMContentLoaded', loadQuiz);
}

// Trading Simulation (Simple)
function simulateTrade() {
    const outcomes = ['Profit', 'Loss'];
    const result = outcomes[Math.floor(Math.random() * outcomes.length)];
    const amount = (Math.random() * 1000).toFixed(2);
    
    const popupContent = `
        <div class="popup-content">
            <span class="close" onclick="closePopup('tradePopup')">&times;</span>
            <h3>Hasil Simulasi Trading</h3>
            <p>Result: ${result}</p>
            <p>Amount: $${amount}</p>
            <p>${result === 'Profit' ? 'Selamat! Trading sukses.' : 'Jangan menyerah, analisis lagi!'}</p>
        </div>
    `;
    
    const popup = document.getElementById('tradePopup');
    if (popup) {
        popup.innerHTML = popupContent;
        popup.style.display = 'block';
    }
}
