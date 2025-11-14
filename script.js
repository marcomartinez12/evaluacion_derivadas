
        // Preguntas del examen - nivel medio-básico
        const questions = [
            {
                question: "¿Cuál es la derivada de f(x) = 3x²?",
                options: ["3x", "6x", "x", "9x"],
                correct: 1,
                expression: "f(x) = 3x²"
            },
            {
                question: "¿Cuál es la derivada de f(x) = sin(x)?",
                options: ["cos(x)", "-cos(x)", "sin(x)", "-sin(x)"],
                correct: 0,
                expression: "f(x) = sin(x)"
            },
            {
                question: "¿Cuál es la derivada de f(x) = eˣ?",
                options: ["eˣ", "xe^(x-1)", "1", "0"],
                correct: 0,
                expression: "f(x) = eˣ"
            },
            {
                question: "¿Cuál es la derivada de f(x) = (2x + 1)²?",
                options: ["2(2x + 1)", "4(2x + 1)", "2x + 1", "4x + 2"],
                correct: 1,
                expression: "f(x) = (2x + 1)²"
            },
            {
                question: "¿Cuál es la derivada de f(x) = ln(x)?",
                options: ["1/x", "x", "ln(x)", "1"],
                correct: 0,
                expression: "f(x) = ln(x)"
            },
            {
                question: "¿Cuál es la derivada de f(x) = x · eˣ?",
                options: ["eˣ", "x · eˣ", "eˣ + x · eˣ", "x + eˣ"],
                correct: 2,
                expression: "f(x) = x · eˣ"
            },
            {
                question: "¿Cuál es la derivada de f(x) = cos(x)?",
                options: ["-sin(x)", "sin(x)", "cos(x)", "-cos(x)"],
                correct: 0,
                expression: "f(x) = cos(x)"
            },
            {
                question: "¿Cuál es la derivada de f(x) = 4x³ - 2x + 1?",
                options: ["12x² - 2", "12x² + 2", "4x² - 2", "12x² - 2x"],
                correct: 0,
                expression: "f(x) = 4x³ - 2x + 1"
            },
            {
                question: "¿Cuál es la derivada de f(x) = √x?",
                options: ["1/(2√x)", "2√x", "√x/2", "1/√x"],
                correct: 0,
                expression: "f(x) = √x"
            },
            {
                question: "¿Cuál es la derivada de f(x) = tan(x)?",
                options: ["sec²(x)", "cos²(x)", "sin²(x)", "cot²(x)"],
                correct: 0,
                expression: "f(x) = tan(x)"
            }
        ];

        let currentQuestion = 0;
        let userAnswers = new Array(questions.length).fill(null);
        let timer;
        let timeLeft = 420; // 7 minutos en segundos

        // Función para iniciar el examen
        function startExam() {
            document.getElementById('welcomePanel').style.display = 'none';
            document.getElementById('examPanel').style.display = 'block';
            
            loadQuestion(currentQuestion);
            startTimer();
        }

        // Función para cargar una pregunta
        function loadQuestion(index) {
            const container = document.getElementById('questionsContainer');
            const question = questions[index];
            
            container.innerHTML = `
                <div class="question">
                    <h3>Pregunta ${index + 1} de ${questions.length}</h3>
                    <div class="math-expression">${question.expression}</div>
                    <p>${question.question}</p>
                    <div class="options">
                        ${question.options.map((option, i) => `
                            <div class="option ${userAnswers[index] === i ? 'selected' : ''}" 
                                 onclick="selectOption(${i})">
                                ${option}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            
            updateProgress();
        }

        // Función para seleccionar una opción
        function selectOption(optionIndex) {
            userAnswers[currentQuestion] = optionIndex;
            
            // Actualizar visualmente la selección
            const options = document.querySelectorAll('.option');
            options.forEach((option, index) => {
                if (index === optionIndex) {
                    option.classList.add('selected');
                } else {
                    option.classList.remove('selected');
                }
            });
        }

        // Función para siguiente pregunta
        function nextQuestion() {
            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                loadQuestion(currentQuestion);
            }
        }

        // Función para pregunta anterior
        function previousQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion(currentQuestion);
            }
        }

        // Función para actualizar la barra de progreso
        function updateProgress() {
            const progress = ((currentQuestion + 1) / questions.length) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        // Función para iniciar el temporizador
        function startTimer() {
            timer = setInterval(() => {
                timeLeft--;
                updateTimerDisplay();
                
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    submitExam();
                }
            }, 1000);
        }

        // Función para actualizar el display del temporizador
        function updateTimerDisplay() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            document.getElementById('timer').textContent = 
                `Tiempo: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
            // Cambiar color del temporizador cuando queda poco tiempo
            if (timeLeft <= 60) {
                document.getElementById('timer').style.background = '#e74c3c';
                document.getElementById('timer').style.animation = 'pulse 0.5s infinite';
            } else {
                document.getElementById('timer').style.background = '#f39c12';
                document.getElementById('timer').style.animation = 'pulse 1s infinite';
            }
        }

        // Función para finalizar el examen
        function submitExam() {
            clearInterval(timer);
            
            // Contar respuestas correctas
            let score = 0;
            let correctAnswers = [];
            
            for (let i = 0; i < questions.length; i++) {
                if (userAnswers[i] === questions[i].correct) {
                    score++;
                    correctAnswers.push(true);
                } else {
                    correctAnswers.push(false);
                }
            }
            
            // Mostrar resultados
            document.getElementById('examPanel').style.display = 'none';
            document.getElementById('resultsPanel').style.display = 'block';
            
            document.getElementById('score').textContent = `${score}/${questions.length}`;
            
            // Calcular porcentaje y dar feedback
            const percentage = (score / questions.length) * 100;
            let feedback = '';
            
            if (percentage >= 90) {
                feedback = '¡Excelente trabajo! Dominas muy bien las derivadas.';
            } else if (percentage >= 70) {
                feedback = '¡Buen trabajo! Tienes una buena comprensión de las derivadas.';
            } else if (percentage >= 50) {
                feedback = 'Tienes una base sólida, pero hay áreas de mejora.';
            } else {
                feedback = 'Necesitas repasar más los conceptos de derivadas.';
            }
            
            document.getElementById('feedback').textContent = feedback;
        }

        // Función para reiniciar el examen
        function restartExam() {
            currentQuestion = 0;
            userAnswers = new Array(questions.length).fill(null);
            timeLeft = 420;
            
            document.getElementById('resultsPanel').style.display = 'none';
            document.getElementById('welcomePanel').style.display = 'block';
        }

        // Inicializar la primera pregunta cuando se carga la página
        window.onload = function() {
            loadQuestion(currentQuestion);
        };
