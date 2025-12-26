// ============================================
// JavaScript для страницы контактов
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeContactForm();
    formatPhoneInput();
});

// ============================================
// Форма обратной связи
// ============================================
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Валидация формы
        if (!validateForm(contactForm)) {
            return;
        }
        
        // Получаем данные формы
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            subject: formData.get('subject') || 'Не указана',
            message: formData.get('message')
        };
        
        // Симулируем отправку
        submitContactForm(data);
    });
}

// ============================================
// Валидация формы
// ============================================
function validateForm(form) {
    let isValid = true;
    
    // Проверка имени
    const name = form.querySelector('#name');
    if (!name.value.trim() || name.value.trim().length < 2) {
        showFieldError(name, 'Введите корректное имя (минимум 2 символа)');
        isValid = false;
    } else {
        clearFieldError(name);
    }
    
    // Проверка телефона
    const phone = form.querySelector('#phone');
    const phonePattern = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;
    if (!phone.value.trim() || !phonePattern.test(phone.value.replace(/\s/g, ''))) {
        showFieldError(phone, 'Введите корректный номер телефона');
        isValid = false;
    } else {
        clearFieldError(phone);
    }
    
    // Проверка email
    const email = form.querySelector('#email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
        showFieldError(email, 'Введите корректный email');
        isValid = false;
    } else {
        clearFieldError(email);
    }
    
    // Проверка сообщения
    const message = form.querySelector('#message');
    if (!message.value.trim() || message.value.trim().length < 10) {
        showFieldError(message, 'Сообщение должно содержать минимум 10 символов');
        isValid = false;
    } else {
        clearFieldError(message);
    }
    
    // Проверка согласия
    const agreement = form.querySelector('input[name="agreement"]');
    if (!agreement.checked) {
        showNotification('Необходимо согласие на обработку персональных данных', 'error');
        isValid = false;
    }
    
    return isValid;
}

// ============================================
// Показ ошибок полей
// ============================================
function showFieldError(field, message) {
    clearFieldError(field);
    
    field.style.borderColor = '#e63946';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #e63946;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        animation: slideDown 0.3s ease-out;
    `;
    
    field.parentElement.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.style.borderColor = '';
    const error = field.parentElement.querySelector('.field-error');
    if (error) {
        error.remove();
    }
}

// ============================================
// Форматирование телефона
// ============================================
function formatPhoneInput() {
    const phoneInput = document.getElementById('phone');
    if (!phoneInput) return;
    
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value[0] === '7' || value[0] === '8') {
                value = '7' + value.substring(1);
            }
            
            let formatted = '+7';
            if (value.length > 1) {
                formatted += ' (' + value.substring(1, 4);
            }
            if (value.length >= 5) {
                formatted += ') ' + value.substring(4, 7);
            }
            if (value.length >= 8) {
                formatted += '-' + value.substring(7, 9);
            }
            if (value.length >= 10) {
                formatted += '-' + value.substring(9, 11);
            }
            
            e.target.value = formatted;
        }
    });
    
    // Устанавливаем начальное значение
    phoneInput.addEventListener('focus', (e) => {
        if (!e.target.value) {
            e.target.value = '+7 (';
        }
    });
}

// ============================================
// Отправка формы
// ============================================
function submitContactForm(data) {
    // Показываем индикатор загрузки
    const submitBtn = document.querySelector('.contact-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    
    // Симулируем отправку на сервер
    setTimeout(() => {
        console.log('Отправка данных формы:', data);
        
        // Скрываем форму и показываем сообщение об успехе
        const form = document.getElementById('contactForm');
        const successMessage = document.getElementById('formSuccess');
        
        form.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Показываем уведомление
        showNotification('Ваше сообщение успешно отправлено!');
        
        // Через 5 секунд возвращаем форму
        setTimeout(() => {
            form.style.display = 'flex';
            successMessage.style.display = 'none';
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 5000);
    }, 1500);
}

// ============================================
// Анимация для FAQ
// ============================================
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        // Переключаем активное состояние
        item.classList.toggle('active');
        
        // Анимация
        const answer = item.querySelector('.faq-answer');
        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.style.marginTop = '0.75rem';
        } else {
            answer.style.maxHeight = '0';
            answer.style.marginTop = '0';
        }
    });
});

// Добавляем стили для FAQ анимации
const faqStyles = document.createElement('style');
faqStyles.textContent = `
    .faq-item {
        cursor: pointer;
        user-select: none;
    }
    
    .faq-answer {
        max-height: 0;
        overflow: hidden;
        transition: all 0.3s ease-out;
        margin-top: 0;
    }
    
    .faq-item.active .faq-answer {
        max-height: 500px;
        margin-top: 0.75rem;
    }
    
    .faq-item.active {
        background: #f8f9fa;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(faqStyles);

console.log('FreshMarket: Скрипт контактов загружен ✓');
