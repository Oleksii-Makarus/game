const button = document.getElementById('gameButton');
const screamer = document.getElementById('screamer');
const screamAudio = document.getElementById('screamAudio');

let clickCount = 0;

button.addEventListener('click', () => {
  clickCount++;

  if (clickCount >= 10) {
    screamer.style.display = 'flex';
    screamAudio.play();
  } else {
    const maxX = window.innerWidth - button.offsetWidth;
    const maxY = window.innerHeight - button.offsetHeight;
    const randX = Math.random() * maxX;
    const randY = Math.random() * maxY;

    button.style.left = `${randX}px`;
    button.style.top = `${randY}px`;
  }
});