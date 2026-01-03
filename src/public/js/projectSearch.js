document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('searchBox');
  const results = document.getElementById('searchResults');

  if (!input || !results) return;

  let timeout;

  input.addEventListener('input', () => {
    clearTimeout(timeout);

    const query = input.value.trim();
    if (!query) {
      results.innerHTML = '';
      return;
    }

    timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/downprjet/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();

        if (!data.success || !data.projects.length) {
          results.innerHTML = '<div class="no-result">No project found</div>';
          return;
        }

        results.innerHTML = data.projects.map(p => `
          <a class="result-item"
             href="/downloadproject?projectId=${p.id}">
            📁 ${p.project_name}
          </a>
        `).join('');

      } catch {
        results.innerHTML = '<div class="no-result">Error</div>';
      }
    }, 300);
  });
});
