// js/home.js
// Simple slideshow for the profile image (Prev / Next)
(() => {
  // list your slideshow images (relative paths)
  const images = [
    'Assets/photo1.jpg',
    'Assets/photo2.jpg',
    'Assets/photo3.jpg'
  ];

  let index = 0;
  const imgEl = document.getElementById('profileImage');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!imgEl) return; // safety

  // helper to update image src and add a tiny fade effect
  function showImage(i) {
    index = (i + images.length) % images.length;
    // fade out -> change -> fade in
    imgEl.style.transition = 'opacity 0.22s';
    imgEl.style.opacity = '0';
    setTimeout(() => {
      imgEl.src = images[index];
      imgEl.style.opacity = '1';
    }, 220);
  }

  // initial
  showImage(index);

  prevBtn?.addEventListener('click', () => showImage(index - 1));
  nextBtn?.addEventListener('click', () => showImage(index + 1));

  // Optional: keyboard support (left / right arrows)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showImage(index - 1);
    if (e.key === 'ArrowRight') showImage(index + 1);
  });
})();
