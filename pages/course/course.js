const initApp = () => {
    const courseId = new URLSearchParams(location.search).get('courseId');
    const course = courses.find((course) => course.id === Number(courseId));

    document.querySelector('#course-title').textContent = course.title;
    document.querySelector('#course-number').textContent = course.number;
    document.querySelector('#course-description').textContent = course.description;
    document.querySelector('#course-image').src = '../../' + course.image;
    document.querySelector('#course-image').alt = course.title;
    document.querySelector('#course-days').textContent = course.days + ' dagar';
    document.querySelector('#course-dates').textContent = course.date;
    document.querySelector('#course-teacher').textContent = course.teacher;
    document.querySelector('#course-price').textContent = course.price + ' kr';
    document.querySelector('#course-rating').textContent = course.review;
    document.querySelector('#course-review-count').textContent = '(' + course.reviewCount + ' omdömen)';

    let format = '';
    if (course.classroom && course.remote) {
        format = 'Klassrum och distans';
    } else if (course.classroom) {
        format = 'Klassrum';
    } else {
        format = 'Distans';
    }
    document.querySelector('#course-format').textContent = format;
    document.querySelector('#book-classroom').addEventListener('click', () => {
        location.href = '../booking/booking.html?courseId=' + course.id + '&type=Klassrum';
    });
    document.querySelector('#book-distance').addEventListener('click', () => {
        location.href = '../booking/booking.html?courseId=' + course.id + '&type=Distans';
    });

};

document.addEventListener('DOMContentLoaded', initApp);