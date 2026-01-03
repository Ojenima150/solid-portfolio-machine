
// ================== delete crud of all 
   // ===== LOAD SKILLS =====
fetch('/api/skill')
  .then(res => res.json())
  .then(skills => {
    const box = document.getElementById('skillsList');
    if (!box) return;

    box.innerHTML = '';

    skills.forEach(skill => {
      box.innerHTML += `
        <div style="margin-bottom:8px;">
          <input id="skill-${skill.id}" value="${skill.name}" />
          <button onclick="saveSkill(${skill.id})">Save</button>
          <button onclick="deleteSkill(${skill.id})">Delete</button>
        </div>
      `;
    });
  });


// ===== SAVE SKILL =====
// ===== DELETE SKILL =====
function deleteSkill(id) {
  fetch(`/admin/api/skill/${id}`, {
    method: 'DELETE'
  }).then(() => location.reload());
}

// ===== UPDATE SKILL =====
function saveSkill(id) {
  const value = document.getElementById(`skill-${id}`).value;

  fetch(`/admin/api/skill/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: value })
  });
}
// ================== end delete crud of all


// ===== LOAD CORE SKILLS =====
fetch('/api/core-skills')
  .then(res => res.json())
  .then(coreSkills => {
    const box = document.getElementById('cSkills');
    if (!box) return;

    box.innerHTML = '';

    coreSkills.forEach(cs => {
      box.innerHTML += `
        <div style="margin-bottom:10px;">
          <input id="cs-cat-${cs.id}" value="${cs.category}" />
          <input id="cs-items-${cs.id}" value="${cs.items}" />

          <button onclick="saveCoreSkill(${cs.id})">Save</button>
          <button onclick="deleteCoreSkill(${cs.id})">Delete</button>
        </div>
      `;
    });
  });
// ===== DELETE CORE SKILL =====
function deleteCoreSkill(id) {
  fetch(`/admin/api/core-skills/${id}`, {
    method: 'DELETE'
  }).then(() => location.reload());
}
// ===== UPDATE CORE SKILL =====
function saveCoreSkill(id) {
  const category = document.getElementById(`cs-cat-${id}`).value;
  const items = document.getElementById(`cs-items-${id}`).value;

  fetch(`/admin/api/core-skills/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ category, items })
  });
}
// ================== end core skills crud of all

// ===== LOAD EXPERIENCE =====
fetch('/api/experience')
  .then(res => res.json())
  .then(exps => {
    const box = document.getElementById('expList');
    if (!box) return;

    box.innerHTML = '';

    exps.forEach(exp => {
      box.innerHTML += `
        <div style="margin-bottom:12px;">
          <input id="exp-title-${exp.id}" value="${exp.title}" />
          <input id="exp-company-${exp.id}" value="${exp.company}" />
          <input id="exp-start-${exp.id}" value="${exp.start_date || ''}" />
          <input id="exp-end-${exp.id}" value="${exp.end_date || ''}" />
          <textarea id="exp-desc-${exp.id}">${exp.description || ''}</textarea>

          <button onclick="saveExperience(${exp.id})">Save</button>
          <button onclick="deleteExperience(${exp.id})">Delete</button>
        </div>
      `;
    });
  });
// ===== DELETE EXPERIENCE =====
function deleteExperience(id) {
  fetch(`/admin/api/experience/${id}`, {
    method: 'DELETE'
  }).then(() => location.reload());
}
// ===== UPDATE EXPERIENCE =====
function saveExperience(id) {
  const title = document.getElementById(`exp-title-${id}`).value;
  const company = document.getElementById(`exp-company-${id}`).value;
  const start_date = document.getElementById(`exp-start-${id}`).value;
  const end_date = document.getElementById(`exp-end-${id}`).value;
  const description = document.getElementById(`exp-desc-${id}`).value;

  fetch(`/admin/api/experience/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      company,
      start_date,
      end_date,
      description
    })
  });
}

// ================== end experience crud of all

// ================== start project crud of all
// ===== LOAD PROJECTS =====
fetch('/api/projects')
  .then(res => res.json())
  .then(projects => {
    const box = document.getElementById('projList');
    if (!box) return;

    box.innerHTML = '';

    projects.forEach(p => {
      box.innerHTML += `
        <div style="margin-bottom:12px;">
          <input id="proj-title-${p.id}" value="${p.title}" />
          <textarea id="proj-desc-${p.id}">${p.description || ''}</textarea>
          <input id="proj-github-${p.id}" value="${p.github || ''}" />
          <input id="proj-live-${p.id}" value="${p.live_link || ''}" />

          <button onclick="saveProject(${p.id})">Save</button>
          <button onclick="deleteProject(${p.id})">Delete</button>
        </div>
      `;
    });
  });
// ===== DELETE PROJECT =====
function deleteProject(id) {
  fetch(`/admin/api/project/${id}`, {
    method: 'DELETE'
  }).then(() => location.reload());
}

function saveProject(id) {
  const title = document.getElementById(`proj-title-${id}`).value;
  const description = document.getElementById(`proj-desc-${id}`).value;
  const github = document.getElementById(`proj-github-${id}`).value;
  const live_link = document.getElementById(`proj-live-${id}`).value;

  fetch(`/admin/api/project/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      description,
      github,
      live_link
    })
  });
}
// ================== end project crud of all

// ================== start certificates crud of all
// ===== LOAD CERTIFICATES =====
fetch('/api/certificates')
  .then(res => res.json())
  .then(certs => {
    const box = document.getElementById('certList');
    if (!box) return;

    box.innerHTML = '';

    certs.forEach(c => {
      box.innerHTML += `
        <div style="margin-bottom:12px;">
          <img src="/uploads/${c.image}" width="80" /><br>

          <input id="cert-title-${c.id}" value="${c.title}" />
          <input id="cert-inst-${c.id}" value="${c.institution}" />
          <input id="cert-type-${c.id}" value="${c.type || ''}" />
          <input id="cert-date-${c.id}" value="${c.end_date || ''}" />
          <input id="cert-link-${c.id}" value="${c.link || ''}" />

          <button onclick="saveCert(${c.id})">Save</button>
          <button onclick="deleteCert(${c.id})">Delete</button>
        </div>
      `;
    });
  });

// ======== delete certificate

function deleteCert(id) {
  fetch(`/admin/api/certificates/${id}`, {
    method: 'DELETE'
  }).then(() => location.reload());
}
// ======== update certificate
function saveCert(id) {
  const title = document.getElementById(`cert-title-${id}`).value;
  const institution = document.getElementById(`cert-inst-${id}`).value;
  const type = document.getElementById(`cert-type-${id}`).value;
  const end_date = document.getElementById(`cert-date-${id}`).value;
  const link = document.getElementById(`cert-link-${id}`).value;

  fetch(`/admin/api/certificates/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      institution,
      type,
      end_date,
      link
    })
  });
}

// ================== end certificates crud of all

                   // ===== LOAD RATINGS =====

// ================== start ratings crud of all
fetch('/api/rate')
  .then(res => res.json())
  .then(ratings => {
    const box = document.getElementById('ratingList');
    if (!box) return;

    box.innerHTML = '';

    ratings.forEach(r => {
      box.innerHTML += `
        <div style="border-bottom:1px solid #ccc; padding:10px 0;">
          <strong>${r.name}</strong> — ⭐ ${r.rating}/5
          <p>${r.reference}</p>

          <button onclick="deleteRating(${r.id})">Delete</button>
        </div>
      `;
    });
  });
// ===== DELETE RATING =====

function deleteRating(id) {
  if (!id) {
    console.error('Invalid rating ID:', id);
    return;
  }

  if (!confirm('Are you sure you want to delete this rating?')) return;

  fetch(`/admin/api/ratings/${id}`, { method: 'DELETE' })
    .then(res => res.ok && location.reload());
}

// ================== end ratings crud of all


// ================== start download project crud of all
// ================== DOWNLOAD PROJECTS (DELETE ONLY)
// ================== DOWNLOAD PROJECTS (DELETE ONLY)
fetch('/api/downprjet')
  .then(res => res.json())
  .then(data => {
    const projects = data.projects;
    const box = document.getElementById('downprjetList');
    if (!box) return;

    box.innerHTML = '';

    projects.forEach(p => {
      box.innerHTML += `
        <div style="border-bottom:1px solid #ccc; padding:10px 0;">
          <strong>${p.project_name}</strong><br>
          Client: ${p.hire_name} (${p.hire_email})<br>

          <button onclick="deleteDownProject(${p.id})">
            Delete
          </button>
        </div>
      `;
    });
  });


// ===== DELETE DOWNLOAD PROJECT =====
function deleteDownProject(id) {
  if (!id) {
    console.error('Invalid project ID:', id);
    return;
  }

  if (!confirm('Delete this download project?')) return;

  fetch(`/admin/api/downprjet/${id}`, {
    method: 'DELETE'
  })
  .then(res => res.ok && location.reload());
}
// ================== end download project crud of all







// ================== start contact us messages crud of all
// ================== CONTACT MESSAGES (DELETE ONLY)
fetch('/api/contact')
  .then(res => res.json())
  .then(data => {
    const messages = data.messages || data;
    const body = document.getElementById('contactTableBody');
    if (!body) return;

    body.innerHTML = '';

    messages.forEach(m => {
      body.innerHTML += `
        <tr>
          <td>${m.id}</td>
          <td>${m.name}</td>
          <td>${m.email}</td>
          <td>${m.message}</td>
          <td>${new Date(m.created_at).toLocaleDateString()}</td>
          <td>
            <button onclick="deleteContact(${m.id})">
              Delete
            </button>
          </td>
        </tr>
      `;
    });
  });

// ===== DELETE CONTACT =====
function deleteContact(id) {
  if (!confirm('Delete this message?')) return;

  fetch(`/admin/api/contact/${id}`, {
    method: 'DELETE'
  })
  .then(res => {
    if (!res.ok) {
      console.error('Delete failed');
      return;
    }
    location.reload();
  });
}
// ================== END CONTACT CRUD
