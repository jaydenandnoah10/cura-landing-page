// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Navbar background on scroll
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = 'none';
  }
});

// Button loading feedback for non-external links
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function (e) {
    const isExternal = this.hasAttribute('target');
    if (isExternal) return;
    const originalText = this.textContent;
    if (!this.classList.contains('btn-outline')) {
      this.textContent = 'Loading...';
      this.disabled = true;
      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
      }, 1200);
    }
  });
});

// Intersection Observer for animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function () {
  const animatedElements = document.querySelectorAll('.feature-card, .step, .pricing-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Feature modal logic
  const featureModal = document.getElementById('feature-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.querySelector('.modal-close');

  const featureExamples = {
    'lead-response': `
      <div class="example chat-example">
        <div class="chat-bubble user">Hi, I'm interested in 123 Maple St. Is it available?</div>
        <div class="chat-bubble ai">Hi Sarah! Yes, 123 Maple St. is available. Would you like Tue 3pm or Wed 11am?</div>
        <div class="chat-bubble user">Tue 3pm works!</div>
        <div class="chat-bubble ai">Great! Calendar invite sent. See you then.</div>
      </div>
    `,
    'calendar-management': `
      <div class="example calendar-example">
        <div class="calendar-card">
          <strong>Showing Booked</strong>
          <p>123 Maple St — Tue, 3:00–3:30 PM</p>
          <small>Invite sent to buyer + agent</small>
        </div>
        <div class="calendar-card">
          <strong>Follow-up</strong>
          <p>Email scheduled 24h after showing</p>
          <small>Sync: Google Calendar</small>
        </div>
      </div>
    `,
    'lead-qualification': `
      <div class="example">
        <p><strong>Qualification Summary</strong></p>
        <ul>
          <li>Budget: $700k</li>
          <li>Pre-approved: Yes</li>
          <li>Timeline: 30–60 days</li>
          <li>Next Step: Tour top 3 properties</li>
        </ul>
      </div>
    `,
    'analytics-insights': `
      <div class="example analytics-example">
        <div class="metric"><strong>Response Time</strong><div>1m 12s</div></div>
        <div class="metric"><strong>Lead-to-Showing</strong><div>34%</div></div>
        <div class="metric"><strong>Deals Won</strong><div>+18%</div></div>
      </div>
    `,
    'security-compliance': `
      <div class="example">
        <p><strong>Security & Compliance</strong></p>
        <p>Encrypted data, role-based access, audit logs, GDPR/CCPA.</p>
      </div>
    `
  };

  function openModal(featureKey, title, iconHtml) {
    if (!featureModal) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = featureExamples[featureKey] || '';
    const icon = document.querySelector('.modal-icon');
    if (icon) icon.innerHTML = iconHtml || '<i class="fas fa-circle"></i>';
    featureModal.classList.add('show');
    featureModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!featureModal) return;
    featureModal.classList.remove('show');
    featureModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.feature-card[data-feature]').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-feature');
      const title = card.querySelector('h3')?.textContent || 'Feature';
      const icon = card.querySelector('.feature-icon')?.innerHTML || '';
      openModal(key, title, icon);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  modalClose?.addEventListener('click', closeModal);
  featureModal?.addEventListener('click', (e) => { if (e.target === featureModal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && featureModal?.classList.contains('show')) closeModal(); });
});
