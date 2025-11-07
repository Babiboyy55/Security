// Global variables
let currentFilter = 'all';
let userAnswers = {};
let isSubmitted = false;

// Initialize the quiz when page loads
document.addEventListener('DOMContentLoaded', function() {
    renderQuestions();
    setupEventListeners();
    updateStats();
});

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Update filter
            currentFilter = this.getAttribute('data-filter');
            // Re-render questions
            renderQuestions();
            updateStats();
        });
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        renderQuestions();
        updateStats();
    });
}

// Get filtered questions
function getFilteredQuestions() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    let filtered = questions;

    // Apply part filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(q => q.part === currentFilter);
    }

    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(q => {
            return q.question.toLowerCase().includes(searchTerm) ||
                   q.options.some(opt => opt.toLowerCase().includes(searchTerm));
        });
    }

    return filtered;
}

// Render questions
function renderQuestions() {
    const container = document.getElementById('quizContainer');
    const filteredQuestions = getFilteredQuestions();

    if (filteredQuestions.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px; color: #666;">Không tìm thấy câu hỏi nào.</p>';
        return;
    }

    container.innerHTML = filteredQuestions.map(q => `
        <div class="question-card" data-question-id="${q.id}">
            <div class="question-header">
                <div class="question-number">${q.id}</div>
                <div class="question-text">${q.question}</div>
            </div>
            <div class="options-container">
                ${q.options.map((option, index) => `
                    <div class="option" onclick="selectOption(${q.id}, ${index})">
                        <input type="radio" 
                               id="q${q.id}_opt${index}" 
                               name="question${q.id}" 
                               value="${index}"
                               ${userAnswers[q.id] === index ? 'checked' : ''}
                               ${isSubmitted ? 'disabled' : ''}>
                        <label for="q${q.id}_opt${index}">${option}</label>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Select an option
function selectOption(questionId, optionIndex) {
    if (isSubmitted) return;
    
    userAnswers[questionId] = optionIndex;
    
    // Update radio button
    const radio = document.getElementById(`q${questionId}_opt${optionIndex}`);
    if (radio) {
        radio.checked = true;
    }
}

// Submit quiz
function submitQuiz() {
    if (isSubmitted) {
        alert('Bạn đã nộp bài rồi!');
        return;
    }

    if (Object.keys(userAnswers).length === 0) {
        alert('Vui lòng trả lời ít nhất một câu hỏi!');
        return;
    }

    const confirmSubmit = confirm('Bạn có chắc chắn muốn nộp bài?');
    if (!confirmSubmit) return;

    isSubmitted = true;

    // Calculate score
    let correctCount = 0;
    let totalAnswered = Object.keys(userAnswers).length;

    // Mark correct and incorrect answers
    questions.forEach(q => {
        const questionCard = document.querySelector(`[data-question-id="${q.id}"]`);
        if (!questionCard) return;

        const userAnswer = userAnswers[q.id];
        
        if (userAnswer !== undefined) {
            const options = questionCard.querySelectorAll('.option');
            
            // Mark correct answer
            options[q.correct].classList.add('correct');
            
            // Mark user's answer if incorrect
            if (userAnswer !== q.correct) {
                options[userAnswer].classList.add('incorrect');
                questionCard.classList.add('incorrect');
            } else {
                correctCount++;
                questionCard.classList.add('correct');
            }
        }
    });

    // Calculate percentage
    const percentage = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

    // Display results
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('totalCount').textContent = totalAnswered;
    document.getElementById('score').textContent = percentage;
    document.getElementById('resultContainer').classList.add('show');

    // Scroll to results
    document.getElementById('resultContainer').scrollIntoView({ behavior: 'smooth' });

    // Disable all radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.disabled = true;
    });
}

// Reset quiz
function resetQuiz() {
    const confirmReset = confirm('Bạn có chắc chắn muốn làm lại? Tất cả câu trả lời sẽ bị xóa.');
    if (!confirmReset) return;

    // Reset variables
    userAnswers = {};
    isSubmitted = false;

    // Hide results
    document.getElementById('resultContainer').classList.remove('show');

    // Reset filter
    currentFilter = 'all';
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === 'all') {
            btn.classList.add('active');
        }
    });

    // Clear search
    document.getElementById('searchInput').value = '';

    // Re-render questions
    renderQuestions();
    updateStats();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update statistics
function updateStats() {
    const filteredQuestions = getFilteredQuestions();
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('displayedQuestions').textContent = filteredQuestions.length;
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to submit
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        submitQuiz();
    }
    // Escape to reset (only when not submitted)
    if (e.key === 'Escape' && !isSubmitted) {
        resetQuiz();
    }
});

// Auto-save answers to localStorage
function saveToLocalStorage() {
    localStorage.setItem('quizAnswers', JSON.stringify(userAnswers));
}

// Load answers from localStorage
function loadFromLocalStorage() {
    const saved = localStorage.getItem('quizAnswers');
    if (saved) {
        userAnswers = JSON.parse(saved);
    }
}

// Save answers whenever they change
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    setInterval(saveToLocalStorage, 1000); // Auto-save every second
});
