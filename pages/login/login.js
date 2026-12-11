const loginForm = document.querySelector('#login-form');

const handleLogin = (event) => {
    event.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    alert('Du är inloggad');
    location.href = '../booking/booking.html' + location.search;
};

loginForm.addEventListener('submit', handleLogin);