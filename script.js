// Đợi cho toàn bộ trang HTML tải xong rồi mới chạy code
document.addEventListener('DOMContentLoaded', function() {
    
    // ===============================================
    // PHẦN 1: LOGIC CHO CÁC NÚT TOGGLE (ẨN/HIỆN)
    // (Dùng cho Trang 2, 3, 4 - Các mục không tương tác)
    // ===============================================
    
    const allToggleButtons = document.querySelectorAll('.toggle-button');
    allToggleButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const contentToToggle = this.nextElementSibling;
            contentToToggle.classList.toggle('hidden');
        });
    });


    // ===============================================
    // PHẦN 2: LOGIC CHO QUIZ CHẤM ĐIỂM
    // (Dùng cho Trang 1 - diagnostic.html)
    // ===============================================

    const quizForm = document.getElementById('diagnosticQuizForm');
    if (quizForm) {
        const quizResultDiv = document.getElementById('quizResult');
        quizForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const correctAnswers = {
                q1: { answer: 'b', type: 'Register' },
                q2: { answer: 'c', type: 'Collocation' },
                q3: { answer: 'b', type: 'Register' }
            };

            let score = 0;
            let errors = { Register: 0, Collocation: 0 };
            const totalQuestions = Object.keys(correctAnswers).length;
            const formData = new FormData(quizForm);

            for (const [question, details] of Object.entries(correctAnswers)) {
                const userAnswer = formData.get(question);
                if (userAnswer === details.answer) {
                    score++;
                } else if (userAnswer !== null) {
                    errors[details.type]++;
                }
            }

            let resultHTML = `<h3>Your Score: ${score} / ${totalQuestions}</h3>`;
            if (score === totalQuestions) {
                resultHTML += `<p>Excellent! You identified all common errors.</p>`;
                quizResultDiv.className = 'quiz-result-success';
            } else {
                resultHTML += `<p>You missed some errors. Here is your breakdown:</p><ul>`;
                if (errors.Register > 0) {
                    resultHTML += `<li><strong>Register Errors:</strong> You missed ${errors.Register} question(s). Review Module 3 & 4.</li>`;
                }
                if (errors.Collocation > 0) {
                    resultHTML += `<li><strong>Collocation Errors:</strong> You missed ${errors.Collocation} question(s). Review Module 4.</li>`;
                }
                resultHTML += `</ul>`;
                quizResultDiv.className = 'quiz-result-fail';
            }
            quizResultDiv.innerHTML = resultHTML;
            quizResultDiv.classList.remove('hidden');
        });
    }

    // ===============================================
    // PHẦN 3: LOGIC MỚI CHO BÀI TẬP TƯƠNG TÁC
    // (Dùng cho Trang 4 - practice.html)
    // ===============================================

    // 1. Tìm tất cả các nút "Check"
    const checkButtons = document.querySelectorAll('.btn-check');

    checkButtons.forEach(button => {
        // 2. Thêm trình nghe sự kiện "click" cho mỗi nút
        button.addEventListener('click', function() {
            
            // 3. Lấy thông tin từ các thuộc tính data-*
            const targetId = this.dataset.target; // ID của ô input
            const answerKeywords = this.dataset.answer.toLowerCase().split(','); // Mảng các từ khóa đáp án
            const fullHint = this.dataset.hint; // Gợi ý/đáp án đầy đủ
            
            // 4. Tìm các phần tử liên quan
            const inputEl = document.getElementById(targetId);
            const feedbackEl = document.getElementById(`feedback_${targetId}`);
            const userValue = inputEl.value.trim().toLowerCase();

            // 5. Logic kiểm tra
            // Kiểm tra xem MỌI từ khóa trong 'answerKeywords' có nằm trong 'userValue' không
            const isCorrect = answerKeywords.every(keyword => userValue.includes(keyword));

            // 6. Cung cấp phản hồi (Feedback)
            if (isCorrect) {
                inputEl.className = 'practice-input correct';
                feedbackEl.textContent = 'Correct!';
                feedbackEl.className = 'feedback-text correct-feedback';
            } else {
                inputEl.className = 'practice-input incorrect';
                feedbackEl.textContent = `Not quite. Correct answer: "${fullHint}"`;
                feedbackEl.className = 'feedback-text incorrect-feedback';
            }
        });
    });

});