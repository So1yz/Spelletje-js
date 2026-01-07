const Startknop = document.getElementById('StartGame');
const Kleurenblok = document.getElementById('Kleurenblok');

let startTime, endTime;

Startknop.addEventListener('click', StartGame);

function StartGame() {
    Kleurenblok.style.backgroundColor = 'red';
    Kleurenblok.addEventListener('click', endGame);
    const randomTime = Math.random() * 10000;
    setTimeout(() => {
        Kleurenblok.style.backgroundColor = 'green';
        startTime = new Date().getTime();
    }, randomTime);
}

function endGame() {
    if (Kleurenblok.style.backgroundColor === 'green') {
        endTime = new Date().getTime();
        const reactionTime = (endTime - startTime) / 1000;
        alert(`Je reactietijd is ${reactionTime} seconden!`);
    }
    else {
        Kleurenblok.style.backgroundColor = 'red';
        Kleurenblok.removeEventListener('click', endGame);
        alert('Te vroeg geklikt! Probeer het opnieuw.');
    }

    Kleurenblok.style.backgroundColor = 'white';
    Kleurenblok.removeEventListener('click', endGame);
}