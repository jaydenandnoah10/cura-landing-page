// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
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
    button.addEventListener('click', function(e) {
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
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .step, .pricing-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Feature modal logic (kept for future; modal container was removed in preview layout)
    const featureModal = document.getElementById('feature-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.querySelector('.modal-close');

    const featureExamples = {
        'lead-response': `
            <div class="example chat-example">
                <div class="chat-bubble user">Hi, I'm interested in 123 Maple St. Is it available?</div>
                <div class="chat-bubble ai">Hi Sarah! Yes, 123 Maple St. is available. Would you like to book a showing for Tue 3pm or Wed 11am?</div>
                <div class="chat-bubble user">Tue 3pm works!</div>
                <div class="chat-bubble ai">Great! I’ve reserved Tue 3pm. You’ll receive a calendar invite and showing details shortly.</div>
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
                    <p>Auto email scheduled 24h after showing</p>
                    <small>Sync: Google Calendar</small>
                </div>
            </div>
        `,
        'lead-qualification': `
            <div class="example">
                <p><strong>Qualification Summary</strong></p>
                <ul>
                    <li>Budget: $700k</li>
                    <li>Pre-approved: Yes (letter on file)</li>
                    <li>Timeline: 30–60 days</li>
                    <li>Next Step: Schedule tour of top 3 properties</li>
                </ul>
            </div>
        `,
        'mobile-app': `
            <div class="example">
                <p><strong>On-the-go Alerts</strong></p>
                <p>Get push notifications for new leads, showing confirmations, and AI-drafted replies to approve with one tap.</p>
            </div>
        `,
        'analytics-insights': `
            <div class="example analytics-example">
                <div class="metric"><strong>Response Time</strong><div>1m 12s</div></div>
                <div class="metric"><strong>Lead-to-Showing</strong><div>34%</div></div>
                <div class="metric"><strong>Deals Won</strong><div>+18%</div></div>
            </div>
            <div class="example" style="margin-top:12px;">
                <p><strong>Weekly Performance</strong></p>
                <div class="chart" role="img" aria-label="Line chart of weekly lead-to-showing conversion">
                    <svg class="chart-svg" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet">
                        <defs>
                            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stop-color="#667eea"/>
                                <stop offset="100%" stop-color="#764ba2"/>
                            </linearGradient>
                            <linearGradient id="fillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stop-color="#667eea" stop-opacity="0.25"/>
                                <stop offset="100%" stop-color="#667eea" stop-opacity="0"/>
                            </linearGradient>
                        </defs>
                        <!-- Grid -->
                        <g class="grid">
                            <line x1="40" y1="30" x2="380" y2="30" />
                            <line x1="40" y1="70" x2="380" y2="70" />
                            <line x1="40" y1="110" x2="380" y2="110" />
                            <line x1="40" y1="150" x2="380" y2="150" />
                            <line x1="40" y1="190" x2="380" y2="190" />
                        </g>
                        <!-- Axes -->
                        <g class="axes">
                            <line x1="40" y1="190" x2="380" y2="190" />
                            <line x1="40" y1="30" x2="40" y2="190" />
                        </g>
                        <!-- Area + Line (weekly conversion %) -->
                        <!-- Points: Mon..Sun -> 14, 22, 28, 25, 32, 36, 34 mapped to Y -->
                        <path class="area" d="M40,190 L40,168 L94,152 L148,138 L202,146 L256,130 L310,122 L364,126 L364,190 Z" fill="url(#fillGrad)" />
                        <path class="line" d="M40,168 L94,152 L148,138 L202,146 L256,130 L310,122 L364,126" />
                        <g class="points">
                            <circle cx="40" cy="168" r="3" />
                            <circle cx="94" cy="152" r="3" />
                            <circle cx="148" cy="138" r="3" />
                            <circle cx="202" cy="146" r="3" />
                            <circle cx="256" cy="130" r="3" />
                            <circle cx="310" cy="122" r="3" />
                            <circle cx="364" cy="126" r="3" />
                        </g>
                        <!-- Labels -->
                        <g class="labels">
                            <text x="40" y="206">Mon</text>
                            <text x="94" y="206">Tue</text>
                            <text x="148" y="206">Wed</text>
                            <text x="202" y="206">Thu</text>
                            <text x="256" y="206">Fri</text>
                            <text x="310" y="206">Sat</text>
                            <text x="364" y="206">Sun</text>
                            <text x="8" y="194">0%</text>
                            <text x="8" y="154">10%</text>
                            <text x="8" y="114">20%</text>
                            <text x="8" y="74">30%</text>
                            <text x="8" y="34">40%</text>
                        </g>
                    </svg>
                </div>
            </div>
        `,
        'security-compliance': `
            <div class="example">
                <p><strong>Security & Compliance</strong></p>
                <p>Encrypted data at rest and in transit, role-based access, audit logs, and GDPR/CCPA support.</p>
            </div>
        `
    };

    function openModal(featureKey, title, iconHtml) {
        modalTitle.textContent = title;
        modalBody.innerHTML = featureExamples[featureKey] || '';
        const icon = document.querySelector('.modal-icon');
        icon.innerHTML = iconHtml || '<i class="fas fa-circle"></i>';
        featureModal.classList.add('show');
        featureModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        featureModal.classList.remove('show');
        featureModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // In this preview layout, clicking feature cards doesn’t open a modal.

    modalClose?.addEventListener('click', closeModal);
    featureModal?.addEventListener('click', (e) => {
        if (e.target === featureModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && featureModal?.classList.contains('show')) {
            closeModal();
        }
    });
});

// Form validation for any future forms
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add loading animation for buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.classList.contains('btn-outline')) {
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 2000);
        }
    });
});
