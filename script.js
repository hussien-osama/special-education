document.querySelectorAll('.card').forEach(function (card) {
  card.addEventListener('click', function () {
    const title = card.querySelector('h2').textContent;
    if (title.startsWith('الصف')) {
      location.href = 'class.html?name=' + encodeURIComponent(title);
    } else {
      alert('انت اخترت: ' + title);
    }
  });
});

.then(() => location.href = 'main.html')