async function loadContent() {
  const hero = await fetch('/api/hero').then(r => r.json());
  const about = await fetch('/api/about').then(r => r.json());

  document.getElementById('hero-heading').textContent = hero.heading;
  document.getElementById('hero-subheading').textContent = hero.subheading;
  document.getElementById('hero-description').textContent = hero.description;
  document.getElementById('about-content').textContent = about.content;
}

loadContent();




