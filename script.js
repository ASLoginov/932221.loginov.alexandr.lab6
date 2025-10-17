const cols = document.getElementById('cols');
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    cols.classList.remove('mode-left', 'mode-right', 'mode-both');
    cols.classList.add('mode-' + btn.dataset.mode);
  });
});
