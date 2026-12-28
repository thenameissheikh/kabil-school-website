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
    if (window.innerWidth > 1000) closeMenu();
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
const readingProgress = document.querySelector('.reading-progress');
if (readingProgress) {
  let scheduled = false;
  const updateProgress = () => {
    const available = document.documentElement.scrollHeight - window.innerHeight;
    readingProgress.style.transform = 'scaleX(' + (available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0) + ')';
    scheduled = false;
  };
  const scheduleProgress = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateProgress);
    }
  };
  window.addEventListener('scroll', scheduleProgress, { passive: true });
  window.addEventListener('resize', scheduleProgress);
  scheduleProgress();
}
/* Motion is an enhancement: content stays visible when APIs or motion are unavailable. */
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionTargets = document.querySelectorAll('.section-head, .about-visual, .about-copy, .learning-card, .facilities-heading, .facilities-grid article, .admission-steps article, .faq-layout > div, .enquiry-inner > div, .enquiry-form, .contact-heading, .contact-details, .footer-main');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-arrive');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  motionTargets.forEach(element => revealObserver.observe(element));
}
const siteHeader = document.querySelector('.header');
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
}
const hero = document.querySelector('.hero');
if (hero && !motionPreference.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let framePending = false;
  let pointerX = 75;
  let pointerY = 30;
  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect();
    pointerX = Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100));
    pointerY = Math.max(0, Math.min(100, (event.clientY - bounds.top) / bounds.height * 100));
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(() => {
        hero.style.setProperty('--pointer-x', pointerX + '%');
        hero.style.setProperty('--pointer-y', pointerY + '%');
        framePending = false;
      });
    }
  }, { passive: true });
}