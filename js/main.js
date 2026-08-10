/* VoiceHub AI - Main Application Logic */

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

  // Helper function for submission status confirmation modal (Success vs Error)
  function showStatusModal(isSuccess, headlineText, messageText) {
    if (!successModal) return;

    const iconContainer = successModal.querySelector('#modal-icon-container');
    const headline = successModal.querySelector('#modal-headline');
    const message = successModal.querySelector('#modal-message');

    if (isSuccess) {
      if (iconContainer) {
        iconContainer.style.background = 'rgba(16, 185, 129, 0.15)';
        iconContainer.style.color = '#10B981';
        iconContainer.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
      }
      if (headline) headline.textContent = headlineText || 'Request Received Successfully!';
      if (message) message.textContent = messageText || 'Our real estate AI team will contact you within 15 minutes to configure your customized AI call agent sandbox.';
    } else {
      if (iconContainer) {
        iconContainer.style.background = 'rgba(239, 68, 68, 0.15)';
        iconContainer.style.color = '#EF4444';
        iconContainer.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
      }
      if (headline) headline.textContent = headlineText || 'Something Went Wrong';
      if (message) message.textContent = messageText || 'We couldn\'t submit your message. Please check your information and try again.';
    }

    openModal(successModal);
  }

  // FormSubmit AJAX Endpoint
  const FORMSUBMIT_AJAX_URL = 'https://formsubmit.co/ajax/4fc3f26e58a247ee07927ed66df4863f';

  // Contact Form Submission Handler (#contact-form)
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Send Inquiry Message';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';
      }

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(FORMSUBMIT_AJAX_URL, {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        const data = await response.json();

        if (response.ok && (data.success === 'true' || data.success === true || data.success === undefined)) {
          showStatusModal(
            true,
            'Request Received Successfully!',
            'Our real estate AI team will contact you within 15 minutes to configure your customized AI call agent sandbox.'
          );
          contactForm.reset();
        } else {
          const errorMsg = data.message || 'There was an issue processing your request. Please try again.';
          showStatusModal(
            false,
            'Something Went Wrong',
            errorMsg
          );
        }
      } catch (err) {
        console.error('FormSubmit AJAX Error:', err);
        showStatusModal(
          false,
          'Something Went Wrong',
          'A network error occurred. Please check your internet connection and try submitting again.'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  // Booking Modal Form Submission Handler (#booking-form)
  const bookingForm = document.querySelector('#booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Confirm Demo Booking';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';
      }

      try {
        const formData = new FormData(bookingForm);
        const response = await fetch(FORMSUBMIT_AJAX_URL, {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        const data = await response.json();

        if (response.ok && (data.success === 'true' || data.success === true || data.success === undefined)) {
          if (meetingModal) meetingModal.classList.remove('active');
          showStatusModal(
            true,
            'Demo Request Received!',
            'Our AI solution architect will reach out shortly to confirm your demo booking time slot.'
          );
          bookingForm.reset();
        } else {
          showStatusModal(
            false,
            'Something Went Wrong',
            'Unable to submit demo booking request. Please check your details and try again.'
          );
        }
      } catch (err) {
        console.error('Booking Form AJAX Error:', err);
        showStatusModal(
          false,
          'Something Went Wrong',
          'A network error occurred while submitting your demo request. Please try again.'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  // Handle Payment Form Submissions (UPI, Card, Netbanking, Bank Wire) via FormSubmit AJAX
  const paymentForms = document.querySelectorAll('#payment-upi-form, #payment-card-form, #payment-netbanking-form, #payment-bank-form');
  paymentForms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Submit Payment';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Processing...';
      }

      try {
        const formData = new FormData(form);

        // Include selected plan title and pricing context if present
        const planTitle = document.querySelector('#payment-plan-title')?.textContent || 'VoiceHub Plan';
        const planPrice = document.querySelector('#payment-plan-price')?.textContent || '';
        const planCycle = document.querySelector('#payment-plan-cycle')?.textContent || '';
        if (!formData.has('selected_plan')) {
          formData.append('selected_plan', `${planTitle} (${planPrice} ${planCycle})`);
        }

        const response = await fetch(FORMSUBMIT_AJAX_URL, {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        const data = await response.json();

        if (response.ok && (data.success === 'true' || data.success === true || data.success === undefined)) {
          if (paymentModal) paymentModal.classList.remove('active');
          showStatusModal(
            true,
            'Payment Request Received!',
            'Thank you! Our activation team has received your payment submission and will configure your subscription within 15 minutes.'
          );
          form.reset();
        } else {
          showStatusModal(
            false,
            'Something Went Wrong',
            'We couldn\'t submit your payment details. Please check your information and try again.'
          );
        }
      } catch (err) {
        console.error('Payment Submission Error:', err);
        showStatusModal(
          false,
          'Something Went Wrong',
          'A network error occurred while submitting your payment. Please check your connection and try again.'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  });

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
