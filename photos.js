const viewer = document.querySelector('.viewer');
const photo = viewer.querySelector('img');
const title = viewer.querySelector('h2');

for (const link of document.querySelectorAll('.room-photo')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const preview = link.querySelector('img');
    title.textContent = link.closest('article').querySelector('h3').textContent;
    photo.src = link.href;
    photo.alt = preview.alt;
    viewer.showModal();
  });
}

viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
