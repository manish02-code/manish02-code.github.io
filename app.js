/* ============================================================
   SmartBanana Marketing Site — app.js
   ============================================================ */

(function () {
  'use strict';

  /* ---- Theme Switcher (Light / Dark Mode) ---- */
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = themeToggle ? themeToggle.querySelector('.sun-icon') : null;
  const moonIcon = themeToggle ? themeToggle.querySelector('.moon-icon') : null;

  function applyTheme(theme) {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
      if (sunIcon) sunIcon.style.display = 'none';
      if (moonIcon) moonIcon.style.display = 'block';
    } else {
      document.body.classList.remove('light-mode');
      if (sunIcon) sunIcon.style.display = 'block';
      if (moonIcon) moonIcon.style.display = 'none';
    }
  }

  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = savedTheme || (systemPrefersLight ? 'light' : 'dark');
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = document.body.classList.contains('light-mode');
      const nextTheme = isLight ? 'dark' : 'light';
      applyTheme(nextTheme);
      localStorage.setItem('theme', nextTheme);
    });
  }

  /* ---- Navbar scroll effect ---- */
  const navbar = document.getElementById('navbar');
  function handleNavbarScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ---- Mobile nav toggle ---- */
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('nav-open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('nav-open'));
    });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Scroll reveal animations ---- */
  const revealTargets = [
    '.feature-card',
    '.step',
    '.security-item',
    '.datatype-card',
    '.pricing-card',
    '.faq-item',
    '.trust-logo-item',
    '.section-header',
    '.hero-demo',
    '.cta-card',
  ].join(', ');

  const revealElements = document.querySelectorAll(revealTargets);
  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Live demo animation ---- */
  const demoBar = document.getElementById('demo-active-bar');
  const demoPct = document.getElementById('demo-active-pct');
  if (demoBar && demoPct) {
    let currentPct = 67;
    let targetPct = 100;
    let animating = true;

    function animateDemoBar() {
      if (!animating) return;
      if (currentPct < targetPct) {
        currentPct = Math.min(currentPct + 0.3, targetPct);
        const rounded = Math.round(currentPct);
        demoBar.style.width = `${currentPct}%`;
        demoPct.textContent = `${rounded}%`;
        requestAnimationFrame(animateDemoBar);
      } else {
        // Pause then reset
        animating = false;
        setTimeout(() => {
          currentPct = 0;
          targetPct = 100;
          demoBar.style.width = '0%';
          demoPct.textContent = '0%';
          animating = true;
          requestAnimationFrame(animateDemoBar);
        }, 2500);
      }
    }

    // Start after a small delay for UX
    setTimeout(() => requestAnimationFrame(animateDemoBar), 1500);
  }

  /* ---- Animated stats counter ---- */
  function animateCounter(el, start, end, duration, suffix) {
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.floor(start + (end - start) * eased);
      el.textContent = value + (suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  /* ---- Typewriter effect for hero demo log ---- */
  const logLines = [
    { time: '14:24:12', text: '⟳ Migrating Google Photos batch 3/5 — 1,240 photos uploaded', cls: 'demo-log-info' },
    { time: '14:25:01', text: '✓ Google Photos migration completed — 3,847 photos transferred', cls: 'demo-log-success' },
    { time: '14:25:03', text: '⟳ Starting Calendar Events migration...', cls: 'demo-log-info' },
    { time: '14:26:10', text: '✓ Calendar migration completed — 842 events synced', cls: 'demo-log-success' },
    { time: '14:26:12', text: '⟳ Starting Contacts migration... (auto rate-limit pacing active)', cls: 'demo-log-info' },
    { time: '14:28:44', text: '✓ Contacts migration completed — 1,203 contacts transferred', cls: 'demo-log-success' },
    { time: '14:28:46', text: '🎉 All services migrated successfully!', cls: 'demo-log-success' },
  ];

  const demoLog = document.querySelector('.demo-log');
  if (demoLog) {
    let logIndex = 0;
    function addLogLine() {
      if (logIndex >= logLines.length) {
        // Reset after pause
        setTimeout(() => {
          // Remove extra lines (keep first 3)
          while (demoLog.children.length > 3) {
            demoLog.removeChild(demoLog.lastChild);
          }
          logIndex = 0;
          scheduleNextLog();
        }, 4000);
        return;
      }

      const line = logLines[logIndex];
      const div = document.createElement('div');
      div.className = 'demo-log-line';
      div.innerHTML = `<span class="demo-log-time">${line.time}</span><span class="demo-log-text ${line.cls}">${line.text}</span>`;
      div.style.opacity = '0';
      div.style.transform = 'translateY(6px)';
      div.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      demoLog.appendChild(div);

      // Keep max 5 lines
      while (demoLog.children.length > 5) {
        demoLog.removeChild(demoLog.firstChild);
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          div.style.opacity = '1';
          div.style.transform = 'translateY(0)';
        });
      });

      logIndex++;
      scheduleNextLog();
    }

    function scheduleNextLog() {
      setTimeout(addLogLine, 1800 + Math.random() * 1200);
    }

    setTimeout(scheduleNextLog, 3000);
  }

  /* ---- Particle glow on feature cards ---- */
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ---- Pricing toggle (monthly/annual) ---- */
  // Future feature placeholder — pricing is already monthly

  /* ---- Copy to clipboard for code blocks ---- */
  document.querySelectorAll('code').forEach(codeEl => {
    codeEl.style.cursor = 'pointer';
    codeEl.title = 'Click to copy';
    codeEl.addEventListener('click', () => {
      navigator.clipboard.writeText(codeEl.textContent).then(() => {
        const orig = codeEl.textContent;
        codeEl.textContent = '✓ Copied!';
        setTimeout(() => { codeEl.textContent = orig; }, 1500);
      }).catch(() => {});
    });
  });

  /* ---- CTA button ripple effect ---- */
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        transform: scale(0);
        animation: ripple-anim 0.6s ease-out forwards;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple keyframes dynamically
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `@keyframes ripple-anim { to { transform: scale(1); opacity: 0; } }`;
  document.head.appendChild(rippleStyle);

  /* ---- Navbar active link highlight on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  function updateActiveNavLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navItems.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === `#${id}`) {
            a.style.color = 'var(--color-text)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  /* ---- Flippable feature cards ---- */
  document.querySelectorAll('.reversible-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't flip if user clicked on a link
      if (e.target.tagName.toLowerCase() === 'a') return;
      card.classList.toggle('flipped');
    });
  });

  /* ---- Sticky Jumplinks Tracking ---- */
  const stickyNav = document.getElementById('sticky-nav');
  const jumpLinks = document.querySelectorAll('.sticky-jumplinks-list a.jumplink');

  function handleStickyNavScroll() {
    if (!stickyNav) return;
    
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight - 80;
      if (window.scrollY >= heroBottom) {
        stickyNav.classList.add('scrolled-past');
      } else {
        stickyNav.classList.remove('scrolled-past');
      }
    }
    
    const scrollY = window.scrollY + 180;
    const trackedSections = [
      document.getElementById('use-cases'),
      document.getElementById('features'),
      document.getElementById('security'),
      document.getElementById('pricing'),
      document.getElementById('faq')
    ];
    
    trackedSections.forEach(section => {
      if (!section) return;
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      
      if (scrollY >= top && scrollY < top + height) {
        jumpLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleStickyNavScroll, { passive: true });

  /* ---- Use Cases Tabs ---- */
  const tabBtns = document.querySelectorAll('.uc-tab-btn');
  const panels = document.querySelectorAll('.uc-panel');

  if (tabBtns.length && panels.length) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        // Remove active class from all buttons and panels
        tabBtns.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        
        // Add active class to clicked button and target panel
        btn.classList.add('active');
        const targetPanel = document.getElementById(`uc-panel-${targetTab}`);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });
  }

  /* ---- Invite Only Modal Controller ---- */
  const modal = document.getElementById('invite-modal');
  const triggers = document.querySelectorAll('.btn-invite-trigger');
  const closeBtn = document.getElementById('modal-close');
  const successCloseBtn = document.getElementById('success-close-btn');
  const modalTabBtns = document.querySelectorAll('.modal-tab-btn');
  const modalPanes = document.querySelectorAll('.modal-pane');
  const formCode = document.getElementById('form-enter-code');
  const formRequest = document.getElementById('form-request-invite');
  const successScreen = document.getElementById('modal-success');
  const successTitle = document.getElementById('success-title');
  const successMessage = document.getElementById('success-message');
  const inviteCodeInput = document.getElementById('invite-code');
  const codeErrorMsg = document.getElementById('code-error-msg');
  const requestEmailInput = document.getElementById('request-email');

  function openModal(e) {
    if (e) e.preventDefault();
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    // Check if the clicked trigger is for requesting an invite
    const trigger = e ? e.currentTarget : null;
    const isRequest = trigger && (
      trigger.textContent.includes('Request') || 
      trigger.id.includes('getstarted') || 
      trigger.id.includes('signup')
    );
    
    resetModal(isRequest ? 'request' : 'code');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function resetModal(defaultTab = 'code') {
    if (formCode) formCode.reset();
    if (formRequest) formRequest.reset();
    if (codeErrorMsg) codeErrorMsg.style.display = 'none';
    
    // Reset tabs
    switchModalTab(defaultTab);
    
    // Restore layout
    const paneCode = document.getElementById('pane-code');
    const paneRequest = document.getElementById('pane-request');
    const modalTabsWrap = document.querySelector('.modal-tabs');
    
    if (paneCode) paneCode.style.display = '';
    if (paneRequest) paneRequest.style.display = '';
    if (modalTabsWrap) modalTabsWrap.style.display = '';
    if (successScreen) successScreen.style.display = 'none';
  }

  function switchModalTab(tabId) {
    modalTabBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    modalPanes.forEach(pane => {
      if (pane.getAttribute('id') === `pane-${tabId}`) {
        pane.classList.add('active');
      } else {
        pane.classList.remove('active');
      }
    });
  }

  if (triggers.length && modal) {
    triggers.forEach(trigger => {
      trigger.addEventListener('click', openModal);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    if (successCloseBtn) {
      successCloseBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close on ESC key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    // Wire Modal Tab Buttons
    modalTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        switchModalTab(btn.getAttribute('data-tab'));
      });
    });

    // Verify invite code form
    if (formCode) {
      formCode.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = inviteCodeInput ? inviteCodeInput.value.trim() : "";
        if (code.toUpperCase().startsWith('BANANA-')) {
          if (codeErrorMsg) codeErrorMsg.style.display = 'none';
          
          // Store invite state
          localStorage.setItem('has_invite', 'true');
          document.cookie = "has_invite=true; path=/; max-age=2592000; SameSite=Lax";
          
          // Transition to success state
          const paneCode = document.getElementById('pane-code');
          const paneRequest = document.getElementById('pane-request');
          const modalTabsWrap = document.querySelector('.modal-tabs');
          
          if (paneCode) paneCode.style.display = 'none';
          if (paneRequest) paneRequest.style.display = 'none';
          if (modalTabsWrap) modalTabsWrap.style.display = 'none';
          
          if (successTitle) successTitle.textContent = "Invite Verified!";
          if (successMessage) successMessage.textContent = "Your invite code has been successfully verified. Redirecting you to login...";
          if (successScreen) successScreen.style.display = 'flex';
          if (successCloseBtn) successCloseBtn.style.display = 'none';
          
          setTimeout(() => {
            closeModal();
            window.location.href = 'http://localhost:3000/';
          }, 1500);
        } else {
          if (codeErrorMsg) codeErrorMsg.style.display = 'block';
        }
      });
    }

    // Waitlist Request Form
    if (formRequest) {
      formRequest.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = requestEmailInput ? requestEmailInput.value.trim() : "";
        
        // Transition to success state
        const paneCode = document.getElementById('pane-code');
        const paneRequest = document.getElementById('pane-request');
        const modalTabsWrap = document.querySelector('.modal-tabs');
        
        if (paneCode) paneCode.style.display = 'none';
        if (paneRequest) paneRequest.style.display = 'none';
        if (modalTabsWrap) modalTabsWrap.style.display = 'none';
        
        if (successTitle) successTitle.textContent = "Request Submitted!";
        if (successMessage) successMessage.textContent = `Thanks for your interest! We've added you to the waitlist and will email you at ${email} once a spot opens up.`;
        if (successScreen) successScreen.style.display = 'flex';
        if (successCloseBtn) successCloseBtn.style.display = '';
      });
    }
  }

  console.log('%cSmartBanana 🚀', 'color:#6366f1;font-size:20px;font-weight:900;');
  console.log('%cBuilt on Rust (Axum + Tokio) + Next.js 16', 'color:#a855f7;font-size:12px;');

})();

