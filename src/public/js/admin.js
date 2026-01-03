//=========== HERO FORM ABout hero update

// document.querySelectorAll('#heroImageForm')[1].addEventListener('submit', async e => {
//   e.preventDefault();

//   const form = e.target;

//   await fetch('/admin/api/hero', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       heading: form.heading.value,
//       subheading: form.subheading.value,
//       description: form.description.value
//     })
//   });

//   alert('Hero updated');
// });


// const heroForm = document.getElementById('heroForm');

// if (heroForm) {
//   heroForm.addEventListener('submit', async e => {
//     e.preventDefault();

//     const form = e.target;

//     const res = await fetch('/admin/api/hero', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         heading: form.heading.value,
//         subheading: form.subheading.value,
//         description: form.description.value
//       })
//     });

//     const data = await res.json();

//     if (data.success) {
//       alert('Hero updated');
//     } else {
//       alert('Update failed');
//     }
//   });
// }




const heroTextForm = document.getElementById('heroTextForm');

if (heroTextForm) {
  heroTextForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      heading: heroTextForm.heading.value,
      subheading: heroTextForm.subheading.value,
      description: heroTextForm.description.value
    };

    const res = await fetch('/admin/api/hero', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const result = await res.json();

    if (result.success) {
      alert('Hero text updated successfully ✅');
    } else {
      alert('Failed to update hero text ❌');
    }
  });
}










// ================ image upload

document
  .getElementById('heroImageForm')
  .addEventListener('submit', async e => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const res = await fetch('/admin/api/hero-image', {
      method: 'POST',
      body: formData
    });

    const data = await res.json();

    if (data.success) {
      alert('Hero image uploaded');
    } else {
      alert(data.error || 'Upload failed');
    }
  });



//========== ABOUT
async function updateAbout() {
  const content = document.getElementById('aboutContent').value;

  await fetch('/admin/api/about', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  });

  alert('About updated');
}
