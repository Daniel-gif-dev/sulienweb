document.getElementById('year').textContent = new Date().getFullYear();

const mobileNav = document.querySelector('.mobile-nav');
mobileNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { mobileNav.open = false; });
});

document.getElementById('enquiry-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const subject = `Website enquiry: ${fields.get('business')}`;
  const body = [
    `Name: ${fields.get('name')}`,
    `Business: ${fields.get('business')}`,
    `Email: ${fields.get('email')}`,
    `Service: ${fields.get('service')}`,
    '', 'Project details:', fields.get('details')
  ].join('\n');
  document.getElementById('form-help').textContent = 'Your email app should open now. Send the prepared message there. If it does not open, email hqsulien@gmail.com directly.';
  window.location.href = `mailto:hqsulien@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
