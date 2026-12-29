const footer = document.createElement('footer');
footer.innerHTML = `
  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:40px">
    <div>
      <h3 style="color:#D9B36C">صباحك فل</h3>
      <p>special-education طلبة الإعدادي.</p>
    </div>
    <div>
      <h3 style="color:#D9B36C">روابط</h3>
      <p><a href="main.html#materials" style="color:inherit">المواد</a></p>
      <p><a href="profile.html" style="color:inherit">ملفي</a></p>
    </div>
    <div>
      <h3 style="color:#D9B36C">تواصل مع المطور</h3>
      <p>[01123076590]للتواصل واتساب</p>
    </div>
  </div>
  <p>© <span id="year"></span> special-education. كل الحقوق محفوظة.</p>`;
footer.style.cssText = 'text-align:center;padding:30px 20px 100px;border-top:1px solid #D9B36C;margin-top:80px';
document.body.appendChild(footer);
document.getElementById('year').textContent = new Date().getFullYear();