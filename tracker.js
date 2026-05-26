(function () {
  const STORAGE_KEY = 'marathon-training-progress-v1';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function updateProgress() {
    const boxes = document.querySelectorAll('.schedule input[type="checkbox"]');
    const checked = Array.from(boxes).filter(b => b.checked).length;
    const total = boxes.length;
    const pct = total ? Math.round((checked / total) * 100) : 0;

    const fill = document.querySelector('.progress-bar .fill');
    const count = document.querySelector('.progress-bar .count');
    if (fill) fill.style.width = pct + '%';
    if (count) count.textContent = checked + ' / ' + total + ' sessions (' + pct + '%)';
  }

  function init() {
    const state = loadState();
    const boxes = document.querySelectorAll('.schedule input[type="checkbox"]');

    boxes.forEach(box => {
      const id = box.dataset.id;
      if (id && state[id]) {
        box.checked = true;
      }
      box.addEventListener('change', () => {
        const cur = loadState();
        if (box.checked) {
          cur[box.dataset.id] = true;
        } else {
          delete cur[box.dataset.id];
        }
        saveState(cur);
        updateProgress();
      });
    });

    const reset = document.querySelector('.reset-btn');
    if (reset) {
      reset.addEventListener('click', () => {
        if (confirm('Clear all checked sessions? This cannot be undone.')) {
          localStorage.removeItem(STORAGE_KEY);
          boxes.forEach(b => (b.checked = false));
          updateProgress();
        }
      });
    }

    updateProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
