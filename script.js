// Простой скрипт авторизации
let user = null;

document.addEventListener('DOMContentLoaded', function() {
    // Проверяем авторизацию
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        user = JSON.parse(savedUser);
        updateNav();
    }

    // Регистрация
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            user = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value
            };
            
            localStorage.setItem('user', JSON.stringify(user));
            updateNav();
            alert('Регистрация успешна!');
            window.location.href = 'index.html';
        });
    }
    
    // Вход
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            user = {
                name: "Пользователь", 
                email: document.getElementById('login-email').value
            };
            
            localStorage.setItem('user', JSON.stringify(user));
            updateNav();
            alert('Вход выполнен!');
            window.location.href = 'index.html';
        });
    }
    
    // Кнопки действий
    document.querySelectorAll('.btn-read, .btn-join').forEach(button => {
        button.addEventListener('click', function() {
            if (!user) {
                if (confirm('Нужно войти! Перейти к входу?')) {
                    window.location.href = 'login.html';
                }
                return;
            }
            alert('Действие выполнено!');
        });
    });
    
    // Выход
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-logout')) {
            e.preventDefault();
            localStorage.removeItem('user');
            user = null;
            updateNav();
            alert('Вы вышли!');
            window.location.href = 'index.html';
        }
    });
});

// Обновление навигации
function updateNav() {
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    
    if (!loginBtn || !registerBtn) return;
    
    if (user) {
        loginBtn.textContent = user.name;
        loginBtn.href = '#';
        registerBtn.textContent = 'Выйти';
        registerBtn.classList.add('btn-logout');
    } else {
        loginBtn.textContent = 'Войти';
        loginBtn.href = 'login.html';
        registerBtn.textContent = 'Регистрация';
        registerBtn.classList.remove('btn-logout');
    }
}