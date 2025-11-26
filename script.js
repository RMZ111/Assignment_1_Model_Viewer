document.addEventListener('DOMContentLoaded', () => {
  const model = document.getElementById('main-model');
  const button = document.getElementById('toggle-rotate');

  button.addEventListener('click', () => {
    if (model.hasAttribute('auto-rotate')) {
      model.removeAttribute('auto-rotate');
      button.textContent = 'Start Rotation';
    } else {
      model.setAttribute('auto-rotate', '');
      button.textContent = 'Stop Rotation';
    }
  });
});
