
  document.querySelectorAll('.card').forEach((c, i) => {
    setTimeout(() => c.classList.add('animate'), i * 300);
  });

  document.querySelector('.cards').classList.add('move');


    // Tab functionality
  const tabs = document.querySelectorAll('.tab');
  const fundingBox = document.getElementById('funding');
  const tokenBox = document.getElementById('token');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');

      // Show corresponding content
      if (tab.dataset.target === 'funding') {
        fundingBox.classList.add('show');
        tokenBox.classList.remove('show');
      } else {
        fundingBox.classList.remove('show');
        tokenBox.classList.add('show');
      }
    });
  });


  // message stand for 5 minite ===========// Select any alert messages
  const alerts = document.querySelectorAll('.alert');

  alerts.forEach(alert => {
    // Fade out after 5 seconds (5000ms)
    setTimeout(() => {
      alert.style.transition = 'opacity 0.5s ease-out';
      alert.style.opacity = '0';
      // Remove element from DOM after fade
      setTimeout(() => alert.remove(), 500);
    }, 5000);
  });

