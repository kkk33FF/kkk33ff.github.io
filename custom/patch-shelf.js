(() => {
  const library = document.querySelector('.patch-library');
  if (!library || library.classList.contains('patch-shelves')) return;

  const projects = new Map();
  for (const heading of library.querySelectorAll('.patch-section-title')) {
    const shelf = document.createElement('div');
    shelf.className = 'patch-shelf';
    heading.after(shelf);

    while (shelf.nextElementSibling?.matches('.patch-project')) {
      const project = shelf.nextElementSibling;
      const title = project.querySelector('h2').textContent;
      const cover = project.querySelector('.patch-screenshot');
      const box = document.createElement('details');
      const summary = document.createElement('summary');
      const sleeve = document.createElement('span');
      const platform = document.createElement('span');
      const name = document.createElement('span');

      box.className = 'patch-box';
      sleeve.className = 'patch-box-sleeve';
      platform.className = 'patch-box-platform';
      platform.textContent = heading.textContent;
      name.className = 'patch-box-title';
      name.textContent = title;
      sleeve.append(platform);
      if (cover) {
        const art = document.createElement('img');
        art.src = cover.getAttribute('src');
        art.alt = '';
        art.loading = 'lazy';
        art.decoding = 'async';
        sleeve.append(art);
      }
      summary.append(sleeve, name);
      box.append(summary, project);
      shelf.append(box);
      projects.set(project.id, box);
    }
  }
  library.classList.add('patch-shelves');

  function openLinkedProject() {
    const box = projects.get(location.hash.slice(1));
    if (!box) return;
    box.open = true;
    requestAnimationFrame(() => box.scrollIntoView({ block: 'start' }));
  }

  openLinkedProject();
  window.addEventListener('hashchange', openLinkedProject);
})();
