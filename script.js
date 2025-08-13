const stars = document.querySelectorAll('#starContainer span');
let rating = 0;

document.getElementById('starContainer').innerHTML = '';
for (let i = 1; i <= 5; i++) {
    let star = document.createElement('span');
    star.textContent = '★';
    star.addEventListener('click', () => {
        rating = i;
        updateStars();
    });
    document.getElementById('starContainer').appendChild(star);
}

function updateStars() {
    const starElems = document.querySelectorAll('#starContainer span');
    starElems.forEach((star, index) => {
        star.classList.toggle('selected', index < rating);
    });
    document.getElementById('ratingText').textContent = `You rated ${rating} star(s)`;
}
