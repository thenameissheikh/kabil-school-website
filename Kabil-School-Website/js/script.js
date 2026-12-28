const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    navLinks.classList.toggle('open', open);
  });
  navLinks.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 850) closeMenu();
  });
}
document.querySelector('#year').textContent = new Date().getFullYear();
const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  const status = document.querySelector('#enquiry-status');
  const submitButton = enquiryForm.querySelector('button[type="submit"]');
  enquiryForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;
    const data = new FormData(enquiryForm);
    const name = String(data.get('parentName') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    if (!name || !phone) {
      (name ? enquiryForm.elements.phone : enquiryForm.elements.parentName).focus();
      return;
    }
    if (!/^https?:$/.test(window.location.protocol)) {
      status.textContent = 'Please use the published website to send your enquiry, or contact us using the options below.';
      return;
    }
    status.textContent = 'Sending your enquiry…';
    submitButton.disabled = true;
    try {
      const response = await fetch('https://formsubmit.co/ajax/info.kabilschool@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      });
      const result = await response.json();
      if (!response.ok || String(result.success).toLowerCase() !== 'true') throw new Error('Submission not accepted');
      status.textContent = 'Your enquiry has been submitted to the school’s enquiry service. The school will contact you.';
      enquiryForm.reset();
    } catch (error) {
      status.textContent = 'We could not send your enquiry. Please try again or contact the school using the options below.';
    } finally {
      submitButton.disabled = false;
    }
  });
}