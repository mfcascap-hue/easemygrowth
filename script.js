// script.js
// - Mobile menu toggle
// - Contact form handling with simple math captcha on index and blog pages
// - Web3Forms integration (fetch to https://api.web3forms.com/submit using provided access key)
// - Year injection for footer

document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const year2 = document.getElementById('year2');
  if (year2) year2.textContent = new Date().getFullYear();

  // Mobile menu open/close (robust)
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const hamburgers = Array.from(document.querySelectorAll('.hamburger'));

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    mobileMenu.style.display = 'block';
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburgers.forEach(h => h.setAttribute('aria-expanded', 'true'));
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }
  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    mobileMenu.style.display = 'none';
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburgers.forEach(h => h.setAttribute('aria-expanded', 'false'));
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }
  hamburgers.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      if (!mobileMenu) return;
      if (mobileMenu.classList.contains('open')) closeMobileMenu();
      else openMobileMenu();
    });
  });
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.mobile-link').forEach(link => link.addEventListener('click', () => setTimeout(closeMobileMenu, 120)));
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      const inner = mobileMenu.querySelector('.mobile-menu-inner');
      if (!inner) return;
      if (!inner.contains(e.target)) closeMobileMenu();
    });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) closeMobileMenu(); });

  // --- Captcha generation utility (simple math) ---
  function generateMathCaptcha() {
    const a = Math.floor(Math.random() * 9) + 1; // 1..9
    const b = Math.floor(Math.random() * 9) + 1;
    return { question: `${a} + ${b} = ?`, answer: (a + b).toString() };
  }

  // Setup captcha for index contact form
  const captchaQuestionEl = document.getElementById('captchaQuestion');
  const captchaAnswerEl = document.getElementById('captchaAnswer');
  const refreshCaptchaBtn = document.getElementById('refreshCaptcha');
  let currentCaptchaAnswer = '';

  function initIndexCaptcha() {
    if (!captchaQuestionEl || !captchaAnswerEl) return;
    const c = generateMathCaptcha();
    captchaQuestionEl.textContent = c.question;
    currentCaptchaAnswer = c.answer;
    captchaAnswerEl.value = '';
  }
  if (refreshCaptchaBtn) refreshCaptchaBtn.addEventListener('click', initIndexCaptcha);
  initIndexCaptcha();

  // Setup captcha for blog contact form (if present)
  const blogCaptchaQuestionEl = document.getElementById('blogCaptchaQuestion');
  const blogCaptchaAnswerEl = document.getElementById('blogCaptchaAnswer');
  const refreshBlogCaptchaBtn = document.getElementById('refreshBlogCaptcha');
  let blogCurrentCaptchaAnswer = '';

  function initBlogCaptcha() {
    if (!blogCaptchaQuestionEl || !blogCaptchaAnswerEl) return;
    const c = generateMathCaptcha();
    blogCaptchaQuestionEl.textContent = c.question;
    blogCurrentCaptchaAnswer = c.answer;
    blogCaptchaAnswerEl.value = '';
  }
  if (refreshBlogCaptchaBtn) refreshBlogCaptchaBtn.addEventListener('click', initBlogCaptcha);
  initBlogCaptcha();

  // Web3Forms configuration
  const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
  const WEB3FORMS_ACCESS_KEY = '846ae968-3843-4afd-b8cf-aef9c7c94b40';

  // Generic function to submit a form to Web3Forms using fetch
  async function submitToWeb3Forms(formEl, extraFields = {}) {
    try {
      const formData = new FormData(formEl);

      // ensure access_key present (form also has hidden input but enforce here)
      if (!formData.get('access_key')) formData.append('access_key', WEB3FORMS_ACCESS_KEY);

      // Append any extra fields if provided
      Object.keys(extraFields).forEach(k => {
        if (!formData.get(k)) formData.append(k, extraFields[k]);
      });

      // Send to Web3Forms
      const resp = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData
      });

      const json = await resp.json();
      return json;
    } catch (err) {
      console.error('Web3Forms submit error', err);
      return { success: false, message: 'Network or submission error' };
    }
  }

  // Handle form submit with captcha validation, then Web3Forms submission
  async function handleContactSubmit(formEl, captchaValue, expectedCaptcha) {
    if (!captchaValue || captchaValue.trim() !== expectedCaptcha) {
      alert('Incorrect captcha answer. Please try again.');
      return;
    }

    // Disable submit button while processing
    const submitBtn = formEl.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    // Optionally add a "source" field
    const source = window.location.pathname || 'website';
    const extra = { source };

    const result = await submitToWeb3Forms(formEl, extra);

    if (submitBtn) submitBtn.disabled = false;

    if (result && result.success) {
      // success — show thank you message
      alert('Thank you — your message has been sent. We will contact you shortly.');
      formEl.reset();
      initIndexCaptcha();
      initBlogCaptcha();
    } else {
      const msg = (result && result.message) ? result.message : 'Unable to send form. Please try again or email us directly.';
      alert('Submission failed: ' + msg);
    }
  }

  // Index contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (contactForm.name.value || '').trim();
      const email = (contactForm.email.value || '').trim();
      const phone = (contactForm.phone.value || '').trim();
      const message = (contactForm.message.value || '').trim();
      const captchaAns = (document.getElementById('captchaAnswer') || { value: '' }).value.trim();

      if (!name || !email) {
        alert('Please provide name and email.');
        return;
      }

      // Submit via Web3Forms (with captcha validation inside handleContactSubmit)
      await handleContactSubmit(contactForm, captchaAns, currentCaptchaAnswer);
    });

    const mailtoBtn = document.getElementById('mailtoBtn');
    if (mailtoBtn) mailtoBtn.addEventListener('click', () => { window.location.href = `mailto:support@easemygrowth`; });
  }

  // Blog contact form
  const blogContactForm = document.getElementById('blogContactForm');
  if (blogContactForm) {
    blogContactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (blogContactForm.name.value || '').trim();
      const email = (blogContactForm.email.value || '').trim();
      const message = (blogContactForm.message.value || '').trim();
      const captchaAns = (document.getElementById('blogCaptchaAnswer') || { value: '' }).value.trim();

      if (!name || !email) {
        alert('Please provide name and email.');
        return;
      }

      await handleContactSubmit(blogContactForm, captchaAns, blogCurrentCaptchaAnswer);
    });

    const blogMailtoBtn = document.getElementById('blogMailtoBtn');
    if (blogMailtoBtn) blogMailtoBtn.addEventListener('click', () => { window.location.href = `mailto:support@easemygrowth`; });
  }
});