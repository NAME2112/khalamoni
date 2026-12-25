const stars = document.getElementById('stars');

for (let i = 0; i < 75; i++) {
  const star = document.createElement('i');
  star.className = 'star';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 2 + 's';
  star.style.opacity = 0.2 + Math.random() * 0.7;
  stars.appendChild(star);
}

function celebrate() {
  const colors = ['#ff78b7', '#ffd889', '#ffffff', '#b9a0ff', '#8de7d4'];

  for (let i = 0; i < 110; i++) {
    const piece = document.createElement('i');
    piece.className = 'burst';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    piece.style.animationDelay = Math.random() * 0.7 + 's';
    piece.style.width = (5 + Math.random() * 7) + 'px';
    piece.style.height = (7 + Math.random() * 10) + 'px';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6500);
  }
}

document.getElementById('surprise').addEventListener('click', () => {
  celebrate();
  document.getElementById('surprise').textContent = 'Lots of love & birthday wishes! ♥';
});
