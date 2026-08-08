/* VoiceHub AI - Main Application Logic */

// Initialize EmailJS SDK when script loads
if (typeof emailjs !== 'undefined') {
  try {
    emailjs.init({
      publicKey: "ptMS0nIGFIEfRjujE",
    });
  } catch (err) {
    console.error('EmailJS Initialization Error:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {

  // Sample AI Voice Call Audio Toggle
  const playSampleCallBtn = document.getElementById('playSampleCallBtn');
  const waveformAnim = document.querySelector('.waveform-anim');
  let isPlayingSample = false;

  if (playSampleCallBtn) {
    playSampleCallBtn.addEventListener('click', () => {
      isPlayingSample = !isPlayingSample;
      if (isPlayingSample) {
        playSampleCallBtn.textContent = '❚❚';
        playSampleCallBtn.style.backgroundColor = 'var(--accent-primary)';
        if (waveformAnim) waveformAnim.style.opacity = '1';
      } else {
        playSampleCallBtn.textContent = '▶';
        playSampleCallBtn.style.backgroundColor = 'var(--accent-secondary)';
      }
    });
  }

  // Animated Statistics Counter
  const counterElements = document.querySelectorAll('.stat-number[data-target]');
  
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'), 10);
        const prefix = entry.target.getAttribute('data-prefix') || '';
        const suffix = entry.target.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = Math.ceil(target / 50);
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          entry.target.textContent = `${prefix}${current}${suffix}`;
        }, 30);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => counterObserver.observe(el));

  // Pricing Monthly / Yearly Billing Toggle
  const billingToggle = document.querySelector('#billing-toggle');
  const priceStarter = document.querySelector('#price-starter');
  const priceGrowth = document.querySelector('#price-growth');
  const priceEnterprise = document.querySelector('#price-enterprise');
  const billingCycleLabels = document.querySelectorAll('.billing-cycle-text');

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const isYearly = billingToggle.checked;
      if (isYearly) {
        if (priceStarter) priceStarter.textContent = '₹39,999';
        if (priceGrowth) priceGrowth.textContent = '₹69,999';
        if (priceEnterprise) priceEnterprise.textContent = '₹99,999';
        billingCycleLabels.forEach(lbl => lbl.textContent = '/year (billed annually)');
      } else {
        if (priceStarter) priceStarter.textContent = '₹2,999';
        if (priceGrowth) priceGrowth.textContent = '₹5,999';
        if (priceEnterprise) priceEnterprise.textContent = '₹9,999';
        billingCycleLabels.forEach(lbl => lbl.textContent = '/month');
      }
    });
  }

  // FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // Universal Booking & Demo Modal Handlers
  const meetingModal = document.querySelector('#meeting-modal');
  const paymentModal = document.querySelector('#payment-modal');
  const successModal = document.querySelector('#success-modal');
  const modalCloseBtns = document.querySelectorAll('.modal-close, .modal-close-trigger');

  // Helper functions for modal state and scroll lock
  function openModal(modal) {
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal(modal) {
    if (modal) {
      modal.classList.remove('active');
      const anyActiveModal = document.querySelector('.modal-overlay.active');
      if (!anyActiveModal) {
        document.body.style.overflow = '';
      }
    }
  }

  function closeAllModals() {
    [meetingModal, paymentModal, successModal].forEach(modal => {
      if (modal) modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }

  // Target pricing buttons specifically for Payment Modal
  const pricingButtons = document.querySelectorAll('.pricing-btn');
  pricingButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const planName = btn.getAttribute('data-plan-name') || 'VoiceHub AI Plan';
      const isYearly = billingToggle ? billingToggle.checked : false;
      const priceMonthly = btn.getAttribute('data-price-monthly') || '₹5,999';
      const priceYearly = btn.getAttribute('data-price-yearly') || '₹69,999';

      const planTitleEl = document.querySelector('#payment-plan-title');
      const planPriceEl = document.querySelector('#payment-plan-price');
      const planCycleEl = document.querySelector('#payment-plan-cycle');

      if (planTitleEl) planTitleEl.textContent = planName;
      if (planPriceEl) planPriceEl.textContent = isYearly ? priceYearly : priceMonthly;
      if (planCycleEl) planCycleEl.textContent = isYearly ? '/year (billed annually)' : '/month';

      openModal(paymentModal);
    });
  });

  // Payment Tab Switcher Logic
  const payTabBtns = document.querySelectorAll('.pay-tab-btn');
  const payPanels = document.querySelectorAll('.pay-content-panel');

  payTabBtns.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');

      payTabBtns.forEach(t => {
        t.classList.remove('active');
        t.style.background = 'transparent';
        t.style.borderColor = 'var(--border-color)';
      });

      tab.classList.add('active');
      tab.style.background = 'var(--accent-teal-soft)';
      tab.style.borderColor = 'var(--accent-secondary)';

      payPanels.forEach(panel => {
        if (panel.id === `pay-content-${targetTab}`) {
          panel.style.display = 'block';
        } else {
          panel.style.display = 'none';
        }
      });
    });
  });

  // Target remaining action buttons for Booking Modal
  const allActionButtons = document.querySelectorAll(`
    .btn-book-meeting, 
    a[href="#book-meeting"]
  `);

  allActionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(meetingModal);
    });
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeAllModals();
    });
  });

  // Close modal when clicking dark overlay background
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Close active modal on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // Handle Payment Form Submissions (UPI, Card, Netbanking, Bank Wire)
  const paymentForms = document.querySelectorAll('#payment-upi-form, #payment-card-form, #payment-netbanking-form, #payment-bank-form');
  paymentForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const planTitle = document.querySelector('#payment-plan-title')?.textContent || 'VoiceHub Plan';
      const planPrice = document.querySelector('#payment-plan-price')?.textContent || '';
      const planCycle = document.querySelector('#payment-plan-cycle')?.textContent || '';

      const userEmail = form.querySelector('[name="user_email"]')?.value || 'devudon958@gmail.com';
      const templateParams = {
        full_name: "Subscriber (" + userEmail + ")",
        user_email: userEmail,
        phone_number: "Payment Method: " + form.id.replace('payment-', '').replace('-form', '').toUpperCase(),
        industry_role: planTitle,
        lead_volume: planPrice + " " + planCycle,
        message: "Subscription purchase request for " + planTitle + " (" + planPrice + " " + planCycle + ")"
      };

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Processing...';
      }

      emailjs.send("service_8wvm7ms", "template_klmzi0l", templateParams)
        .then(() => {
          if (paymentModal) paymentModal.classList.remove('active');
          if (successModal) successModal.classList.add('active');
          form.reset();
        })
        .catch((err) => {
          console.error("EmailJS payment notification error:", err);
          if (paymentModal) paymentModal.classList.remove('active');
          if (successModal) successModal.classList.add('active');
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
        });
    });
  });

  // Contact Form Submission Handler (id="contact-form")
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = contactForm;
      const templateParams = {
        full_name: form.first_name.value + " " + form.last_name.value,
        user_email: form.user_email.value,
        phone_number: form.phone_number.value || "Not provided",
        industry_role: form.industry_role.value,
        lead_volume: form.lead_volume.value,
        message: form.message.value
      };

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';
      }

      emailjs.send("service_8wvm7ms", "template_klmzi0l", templateParams)
        .then(() => {
          if (successModal) successModal.classList.add('active');
          form.reset();
        })
        .catch((err) => {
          console.error("EmailJS error:", err);
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
        });
    });
  }

  // Booking Modal Form Submission Handler (id="booking-form")
  const bookingForm = document.querySelector('#booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = bookingForm;
      const templateParams = {
        full_name: form.booking_name ? form.booking_name.value : '',
        user_email: form.booking_email ? form.booking_email.value : '',
        phone_number: (form.booking_phone ? form.booking_phone.value : '') || "Not provided",
        industry_role: form.company_type ? form.company_type.value : '',
        lead_volume: "Demo Request (" + (form.preferred_datetime ? form.preferred_datetime.value : '') + ")",
        message: "Preferred Demo Date & Time: " + (form.preferred_datetime ? form.preferred_datetime.value : '')
      };

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';
      }

      emailjs.send("service_8wvm7ms", "template_klmzi0l", templateParams)
        .then(() => {
          if (meetingModal) meetingModal.classList.remove('active');
          if (successModal) successModal.classList.add('active');
          form.reset();
        })
        .catch((err) => {
          console.error("EmailJS error:", err);
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
        });
    });
  }

  // Live Hero AI Call Timer
  const heroCallTimer = document.querySelector('#heroCallTimer');
  if (heroCallTimer) {
    let elapsedSeconds = 48;
    setInterval(() => {
      elapsedSeconds++;
      const minutes = Math.floor(elapsedSeconds / 60).toString().padStart(2, '0');
      const seconds = (elapsedSeconds % 60).toString().padStart(2, '0');
      heroCallTimer.textContent = `${minutes}:${seconds}`;
    }, 1000);
  }

  // What Makes Us Different — Editorial Accordion Logic
  const diffAccordion = document.getElementById('diffAccordion');
  if (diffAccordion) {
    const items = diffAccordion.querySelectorAll('.diff-accordion-item');

    items.forEach(item => {
      const trigger = item.querySelector('.diff-accordion-trigger');
      if (!trigger) return;

      item.addEventListener('click', (e) => {
        const isCurrentlyActive = item.classList.contains('active');

        // Close all other accordion items
        items.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherTrigger = otherItem.querySelector('.diff-accordion-trigger');
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle clicked item
        if (isCurrentlyActive) {
          item.classList.remove('active');
          trigger.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

});
