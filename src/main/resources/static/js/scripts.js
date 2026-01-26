// Redirect to poll on click
    function redirectToPoll(pollId){
        window.location = '/poll/' + pollId;
    }

    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll(".poll-list[data-poll-id]").forEach(card => {
            card.addEventListener("click", () => {
                const pollId = card.getAttribute('data-poll-id');
                redirectToPoll(pollId);
            })
        })
    })
// ==========================

// "Index" polls scrolls
    document.addEventListener('DOMContentLoaded', function() {
        const scrollContainer = document.getElementById('scrollContainer');
        const btnScrollLeft = document.getElementById('btn-scroll-left');
        const btnScrollRight = document.getElementById('btn-scroll-right');

        if (scrollContainer) {
            function scrollToLeft() {
                scrollContainer.scrollBy({ left: -1200, behavior: 'smooth' });
            }

            function scrollToRight() {
                scrollContainer.scrollBy({ left: 1200, behavior: 'smooth' });
            }

            if (btnScrollLeft) {
                btnScrollLeft.addEventListener('click', scrollToLeft);
            }

            if (btnScrollRight) {
                btnScrollRight.addEventListener('click', scrollToRight);
            }
        }
    });
// ==========================

// Popover script
    document.addEventListener('DOMContentLoaded', function() {
        const popovers = document.querySelectorAll('[data-bs-toggle="popover"]');
        popovers.forEach(popover => {
            new bootstrap.Popover(popover);
        });
    });
// ==========================

// Copy button script
    const currentUrl = window.location.href;

    const modalFooter = document.getElementById('staticBackdropFooter');
    const recipientInput = document.getElementById('recipient-name');
    const copyBtn = document.getElementById('copyLinkBtn');
    const copyToastEl = document.getElementById('copyToast');

    if (modalFooter && recipientInput) {
        modalFooter.addEventListener('show.bs.modal', function () {
            recipientInput.value = currentUrl;
        });
    }

    if (copyBtn && copyToastEl) {
        copyBtn.addEventListener('click', function() {
            navigator.clipboard.writeText(currentUrl).then(function() {
                const toast = new bootstrap.Toast(copyToastEl);
                toast.show();
            }).catch(function(err) {
                console.error('Erro ao copiar: ', err);
                alert('Erro ao copiar o link');
            });
        });
    }
// ==========================

// "Create Poll" page add option
    document.addEventListener('DOMContentLoaded', function() {
        const container = document.getElementById('options-container');
        const addBtn = document.getElementById('add-btn');

        function addOption() {
            if (!container) return;
            const currentOptions = container.querySelectorAll('.option-group').length;

            if (currentOptions >= 6) {
                alert('Máximo de 6 opções permitidas!');
                return;
            }

            const index = currentOptions;

            const newOption = document.createElement('div');
            newOption.classList.add('option-group', 'mb-2');
            newOption.innerHTML = `
                <div class="input-group">
                    <input type="text" class="form-control"
                           name="options[${index}].text"
                           placeholder="Opção ${index + 1}" required>
                    <button type="button" class="remove-btn btn-danger">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                </div>
            `;

            container.appendChild(newOption);

            const removeBtn = newOption.querySelector('.remove-btn');
            removeBtn.addEventListener('click', function() {
                removeOption(removeBtn);
            });
        }

        function removeOption(button) {
            if (!container) return;
            const optionGroups = container.querySelectorAll('.option-group');

            if (optionGroups.length > 2) {
                button.closest('.option-group').remove();

                container.querySelectorAll('.option-group').forEach((group, index) => {
                    const input = group.querySelector('input');
                    input.name = `options[${index}].text`;
                    input.placeholder = `Opção ${index + 1}`;
                });
            }
        }

        if (addBtn && container) {
            addBtn.addEventListener('click', addOption);
        }

        if (container) {
            container.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    removeOption(btn);
                });
            });
        }
    });
// ==========================

// Toast "My account" page
    document.addEventListener('DOMContentLoaded', function() {
        const toast = document.querySelector('.toast');
        if (toast) {
            setTimeout(function() {
                toast.classList.remove('show');
            }, 5000);

            toast.addEventListener('click', function() {
                toast.classList.remove('show');
            });
        }
    });
// ==========================

// Validate password
    document.addEventListener('DOMContentLoaded', function() {
        const password = document.getElementById('password');
        const passwordConfirmation = document.getElementById('passwordConfirmation');
        const message = document.getElementById('passwordMessage');
        const submitBtn = document.querySelector('button[type="submit"]');

        if (password && passwordConfirmation && message) {
            function validatePassword() {
                password.classList.remove('is-valid', 'is-invalid');
                passwordConfirmation.classList.remove('is-valid', 'is-invalid');
                message.classList.remove('valid-feedback', 'invalid-feedback');

                if (password.value === '' || passwordConfirmation.value === '') {
                    message.textContent = '';
                    return;
                }

                if (password.value === passwordConfirmation.value) {
                    password.classList.add('is-valid');
                    passwordConfirmation.classList.add('is-valid');
                    message.textContent = '✓ Senhas coincidem';
                    message.classList.add('valid-feedback');
                    if (submitBtn) submitBtn.disabled = false;
                } else {
                    password.classList.add('is-invalid');
                    passwordConfirmation.classList.add('is-invalid');
                    message.textContent = '✗ As senhas não coincidem';
                    message.classList.add('invalid-feedback');
                    if (submitBtn) submitBtn.disabled = true;
                }
            }

            password.addEventListener('keyup', validatePassword);
            passwordConfirmation.addEventListener('keyup', validatePassword);

            [password, passwordConfirmation].forEach(input => {
                input.addEventListener('input', function() {
                    if (this.value.trim() !== '') {
                        this.classList.remove('is-invalid');
                    }
                });
            });
        }
    });
// ==========================

// "Register" page invalid feedback
    document.addEventListener('DOMContentLoaded', function() {
        const inputs = document.querySelectorAll('.form-control');

        inputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    this.classList.remove('is-invalid');
                    const errorDiv = this.parentNode.querySelector('.invalid-feedback');
                    if (errorDiv) {
                        errorDiv.style.display = 'none';
                    }
                }
            });
        });
    });
// ==========================

// Vote button disabled before option checked on "Poll details" page
    document.addEventListener('DOMContentLoaded', function() {
        const voteBtn = document.getElementById('btn-vote');
        const options = document.querySelectorAll('.form-check-input');

        if (voteBtn && options.length > 0) {
            options.forEach(opt => {
                opt.addEventListener('change', function() {
                    const anyChecked = Array.from(options).some(o => o.checked);
                    voteBtn.disabled = !anyChecked;
                });
            });
        }
    });
// ==========================

// Poll Timer script
    let hasExpiredPoll = false;

    function formatTimeLeft(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) {
            return 'Restam ' + days + 'd ' + (hours % 24) + 'h';
        } else if (hours > 0) {
            return 'Restam ' + hours + 'h ' + (minutes % 60) + 'm';
        } else if (minutes > 0) {
            return 'Restam ' + minutes + 'm ' + (seconds % 60) + 's';
        } else {
            return 'Restam ' + seconds + 's';
        }
    }

    function updateTimers() {
        const timers = document.querySelectorAll('.poll-timer');
        let anyPollJustExpired = false;

        timers.forEach(timer => {
            const expiresAt = parseInt(timer.getAttribute('data-expires-at'), 10);
            const now = Date.now();
            const timeLeft = expiresAt - now;

            if (timeLeft <= 0) {
                const wasExpired = timer.textContent === 'Finalizada';

                if (!wasExpired) {
                    anyPollJustExpired = true;
                }

                timer.textContent = 'Finalizada';
                timer.className = 'badge bg-timer-closed bg-warning';
            } else {
                timer.textContent = formatTimeLeft(timeLeft);
            }
        });

        if (anyPollJustExpired && !hasExpiredPoll) {
            hasExpiredPoll = true;
            setTimeout(() => {
                console.log('Poll expired, reloading page...');
                window.location.reload();
            }, 1000);
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        updateTimers();
        setInterval(updateTimers, 1000);
    });
// ==========================