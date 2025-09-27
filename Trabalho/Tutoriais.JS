const overlay = document.getElementById('videoOverlay');
const frame = document.getElementById('videoFrame');
const closeBtn = document.getElementById('closeVideo');
const links = document.querySelectorAll('.open-video');

// Abrir vídeo
links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const videoUrl = link.getAttribute('data-video') + "?autoplay=1";
    frame.src = videoUrl;
    overlay.style.display = 'flex';
  });
});

// Fechar vídeo (botão X)
closeBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
  frame.src = "";
});

// Fechar clicando fora do vídeo
overlay.addEventListener('click', e => {
  if (e.target === overlay) {
    overlay.style.display = 'none';
    frame.src = "";
  }
});
