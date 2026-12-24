const sampleForm = document.getElementById('sample-enquiry-form');
sampleForm?.addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('sample-form-status').textContent = 'Preview only. Nothing was sent or saved.';
});
