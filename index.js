const popularCourses = document.querySelector('#popular-courses');

const initApp = () => {
    loadCourses();
}

const courseList = document.querySelector('#course-list');

const loadCourses = () => {
    const popular = courses.filter((course) => course.popular);
    displayCourses(popular, popularCourses);
    displayCourses(courses, courseList);
};



const displayCourses = (courses, list) => {

    courses.map((course) => {

        const card = createCard();
        const image = createImage(course.image, course.title, course.id);
        const title = document.createElement('h3');

        title.textContent = course.title;
        title.classList.add('course-card__title');

        const days = createSpan(course.days + ' dagar', 'course-card__info');
        const date = createSpan('Start: ' + course.date, 'course-card__info');
        const price = createSpan(course.price + ' kr', 'course-card__price');
        const rating = createSpan('★ ' + course.review + ' (' + course.reviewCount + ' omdömen)', 'course-card__info');
        const infoButton = document.createElement('a');
        infoButton.textContent = 'Mer info';
        infoButton.href = 'pages/course/course.html?courseId=' + course.id;
        infoButton.classList.add('button', 'button--secondary');

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(days);
        card.appendChild(date);
        card.appendChild(price);
        card.appendChild(rating);
        card.appendChild(infoButton);
        list.appendChild(card);

    });

    const images = Array.from(list.querySelectorAll('.course-card img'));
    addImageNavigationClickHandler(images, 'pages/course/course.html');

};

const createCard = () => {
    const card = document.createElement('li');
    card.classList.add('course-card');
    return card;
};

const createSpan = (text, className) => {
    const span = document.createElement('span');
    span.textContent = text;
    span.classList.add(className);
    return span;
};

const createImage = (imageUrl, alt, id) => {
    const image = document.createElement('img');
    image.setAttribute('src', imageUrl);
    image.setAttribute('alt', alt);
    image.setAttribute('id', id);
    return image;
};

const addImageNavigationClickHandler = (images, url) => {
    images.map(image => {
        const id = image.getAttribute('id');
        image.addEventListener('click', () => {
            location.href = `${url}?courseId=${id}`;

        });
    });
};

document.addEventListener('DOMContentLoaded', initApp);