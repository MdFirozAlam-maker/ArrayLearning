function checkAnswer(questionNum) {
            const input = document.getElementById('q' + questionNum);
            const result = document.getElementById('result' + questionNum);
            const answer = input.value.trim().toLowerCase();
            
            // Clear previous results
            result.innerHTML = '';
            
            if (answer === '') {
                result.textContent = 'Please enter an answer first.';
                result.className = 'result incorrect';

                input.addEventListener("focus", function clearError(){
                    result.textContent = "";
                    result.classList.remove("incorrect", "correct"); 
                    input.removeEventListener("focus",clearError)
                });

                return;
            }
            
            // Check answers
            if (questionNum === 1) {
                if (answer.includes('animals') && answer.includes('[') && answer.includes(']')) {
                    result.textContent = 'Correct! Example: let animals = ["cat", "dog", "bird"];';
                    result.className = 'result correct';
                    input.addEventListener("focus",function clearError() {
                        result.context = "";
                        result.classList.remove("correct", "incorrect");
                    })
                } else {
                    result.textContent = 'Almost! Remember to use square brackets [] for arrays.';
                    result.className = 'result incorrect';
                    input.addEventListener("focus",function clearError() {
                        result.context = "";
                        result.classList.remove("correct", "incorrect");
                    })
                }
            }
            
            else if (questionNum === 2) {
                if (answer === '20') {
                    result.textContent = 'Correct! numbers[1] is 20 (remember: counting starts at 0).';
                    result.className = 'result correct';
                    input.addEventListener("focus",function clearError() {
                        result.textContent = "";
                        result.classList.remove("correct", "incorrect");
                    })
                } else {
                    result.textContent = 'Incorrect. Try again! Remember: [0] is first, [1] is second.';
                    result.className = 'result incorrect';
                    input.addEventListener("focus",function clearError() {
                        result.textContent = "";
                        result.classList.remove("correct", "incorrect");
                    })
                }
            }
            
            else if (questionNum === 3) {
                if (answer.includes('push') && answer.includes('mango')) {
                    result.textContent = 'Correct! Use: fruits.push("mango");';
                    result.className = 'result correct';
                    input.addEventListener("focus",function clearError() {
                        result.textContent = "";
                        result.classList.remove("correct", "incorrect");
                    })
                } else {
                    result.textContent = 'Hint: Use the push() method to add to the end.';
                    result.className = 'result incorrect';
                    input.addEventListener("focus",function clearError() {
                        result.textContent = "";
                        result.classList.remove("correct", "incorrect");
                    })
                }
            }
            
            else if (questionNum === 4) {
                if (answer === '2') {
                    result.textContent = 'Correct! There are 2 items in the colors array.';
                    result.className = 'result correct';
                    input.addEventListener("focus",function clearError() {
                        result.textContent = "";
                        result.classList.remove("correct", "incorrect");
                    })
                } else {
                    result.textContent = 'Incorrect. Count the items: "red" and "blue".';
                    result.className = 'result incorrect';
                    input.addEventListener("focus",function clearError() {
                        result.textContent = "";
                        result.classList.remove("correct", "incorrect");
                    })
                }
            }
        }