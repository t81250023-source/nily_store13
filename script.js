// إخفاء شاشة الانتظار بعد 3 ثوانٍ
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('splash').classList.add('hidden');
  }, 3000);
});
