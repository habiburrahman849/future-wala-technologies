const form = document.querySelector('#project-form');
const service = document.querySelector('#service');
const feedback = form.querySelector('[role="status"]');

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
    feedback.textContent = '';
  });
});

form.addEventListener('input', () => {
  feedback.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const name = fields.get('name').trim();
  const details = fields.get('details').trim();

  if (!name || !details) {
    feedback.textContent = 'Enter your name and project details before downloading.';
    form.elements.namedItem(name ? 'details' : 'name').focus();
    return;
  }

  const brief = [
    'Future Wala Technologies — Project Brief',
    '',
    'Name: ' + name,
    'Email: ' + fields.get('email'),
    'Service: ' + fields.get('service'),
    '',
    'Project details',
    details,
    '',
  ].join('\n');

  const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
  const download = document.createElement('a');
  download.href = url;
  download.download = 'future-wala-project-brief.txt';
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  feedback.textContent = 'Your brief is ready. Check your downloads.';
});

form.querySelector('button[type="submit"]').disabled = false;
