// js/about.js
// 1) Simple typewriter animation for a single line
// 2) Show More toggle for journey details

(() => {
  /* ---- Typewriter ---- */
  const texts = [
    "I build simple, useful web experiences.",
    "I enjoy learning HTML, CSS and JavaScript.",
    "I care about consistency, clarity and design."
  ];
  const typeEl = document.getElementById('typewriter');
  const cursorEl = document.getElementById('cursor');
  if (typeEl && cursorEl) {
    let textIndex = 0;
    let charIndex = 0;
    let typing = true;

    function type() {
      const current = texts[textIndex];
      if (charIndex <= current.length) {
        typeEl.textContent = current.slice(0, charIndex);
        charIndex++;
        setTimeout(type, 70); // typing speed (ms)
      } else {
        // pause, then delete
        setTimeout(() => erase(), 900);
      }
    }
    function erase() {
      const current = texts[textIndex];
      if (charIndex >= 0) {
        typeEl.textContent = current.slice(0, charIndex);
        charIndex--;
        setTimeout(erase, 40); // erasing speed
      } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, 300);
      }
    }

    // blink cursor
    setInterval(() => {
      cursorEl.style.opacity = cursorEl.style.opacity === '0' ? '1' : '0';
    }, 500);

    // start
    type();
  }

  /* ---- Show More toggle ---- */
  const toggleBtn = document.getElementById('toggleJourney');
  const extra = document.getElementById('journey-extra');

  if (toggleBtn && extra) {
    toggleBtn.addEventListener('click', () => {
      const isHidden = extra.style.display === 'none' || extra.style.display === '';
      extra.style.display = isHidden ? 'block' : 'none';
      toggleBtn.textContent = isHidden ? 'Show Less' : 'Show More';
    });
  }
})();
