

console.log('Data Science page loaded');

// Optional: small animation or effect
document.querySelectorAll('.service-box').forEach(box => {
  box.addEventListener('mouseenter', () => {
    box.style.transform = 'translateY(-5px)';
  });

  box.addEventListener('mouseleave', () => {
    box.style.transform = 'translateY(0)';
  });
});
