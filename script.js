const button = document.getElementById('magicButton');
const message = document.getElementById('message');
const clickCount = document.getElementById('clickCount');

let clicks = 0;

button.addEventListener('click', () => {
  clicks += 1;
  clickCount.textContent = `Počet kliknutí: ${clicks}`;

  if (clicks % 2 === 1) {
    message.textContent = 'Fantastické! JavaScript právě změnil tuto zprávu.';
    document.body.style.background = 'radial-gradient(circle at top, #1f324e 0%, #0b1220 60%)';
  } else {
    message.textContent = 'Klikněte znovu pro další změnu a interakci.';
    document.body.style.background = 'radial-gradient(circle at top, #162a44 0%, #0e1726 60%)';
  }
});
