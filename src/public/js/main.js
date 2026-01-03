document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const messageBox = document.getElementById('message-box');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            const formData = new FormData(form);

            fetch('/api/contact', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    messageBox.textContent = 'Your message has been sent successfully!';
                    form.reset();
                } else {
                    messageBox.textContent = 'There was an error sending your message. Please try again.';
                }
            })
            .catch(error => {
                messageBox.textContent = 'There was an error sending your message. Please try again.';
                console.error('Error:', error);
            });
        });
    }

    const toggleMenu = document.getElementById('toggle-menu');
    const navMenu = document.getElementById('nav-menu');

    if (toggleMenu) {
        toggleMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    const searchBox = document.getElementById('searchBox');
    const searchResults = document.getElementById('searchResults');
    if (searchBox && searchResults) {
        let t;
        searchBox.addEventListener('input', (e) => {
            clearTimeout(t);
            const q = e.target.value.trim();
            if (!q) { searchResults.innerHTML = ''; return; }
            t = setTimeout(async () => {
                const res = await fetch(`/api/projects/search?q=${encodeURIComponent(q)}`);
                const data = await res.json();
                if (data.success) {
                    searchResults.innerHTML = data.results.map(r =>
                        `<div class="sr-item" data-id="${r.id}"><strong>${r.project_name}</strong> — ${r.hire_name || ''}</div>`
                    ).join('');
                    searchResults.querySelectorAll('.sr-item').forEach(el => {
                        el.addEventListener('click', () => {
                            location.href = `/downloadprojct?projectId=${el.dataset.id}`;
                        });
                    });
                }
            }, 250);
        });
    }
});