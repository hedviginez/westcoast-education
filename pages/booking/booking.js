const initApp = () => {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        location.href = '../login/login.html' + location.search;
        return;
    }
    
    const courseId = new URLSearchParams(location.search).get('courseId');
    const course = courses.find((course) => course.id === Number(courseId));
 
    document.querySelector('#booking-course').textContent = course.title;
    document.querySelector('#booking-course-number').textContent = course.number;
    document.querySelector('#booking-date').textContent = course.date;
    document.querySelector('#booking-days').textContent = course.days + ' dagar';
    document.querySelector('#booking-price').textContent = course.price + ' kr';
 
    const type = new URLSearchParams(location.search).get('type');
    document.querySelector('#booking-type').textContent = type;
};
 
document.addEventListener('DOMContentLoaded', initApp);