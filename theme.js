const themeBtn = document.createElement('button');
themeBtn.id = 'theme';
themeBtn.type = 'button';
document.body.appendChild(themeBtn);

function apply() {
  const light = localStorage.getItem('light') === 'true';
  document.body.classList.toggle('light', light);
  themeBtn.textContent = light ? '🌙' : '☀️';
}

themeBtn.onclick = function () {
  localStorage.setItem('light', !document.body.classList.contains('light'));
  apply();
};

apply();
// عشان يتطبق كمان لما ترجع بسهم الرجوع
window.addEventListener('pageshow', apply);