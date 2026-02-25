// Interactive features for Danu Orthopedic Center
(function() {
  // Populate content from JS content object
  function populateContent() {
    if (!window.danuContent) return;
    const content = window.danuContent.getContent();

    // Map content keys to element selectors
    const mapping = {
      'hero-tag': content.hero.tagline,
      'hero-title-prefix': 'Restoring',
      'hero-title-highlight': 'Movement,',
      'hero-title-suffix': 'Rebuilding',
      'hero-title-highlight2': 'Lives.',
      'hero-description': content.hero.description,
      'hero-patients': content.hero.highlights.patients,
      'hero-specialists': content.hero.highlights.specialists,
      'site-phone': content.contact.phone,
      'site-hours': 'Mon – Sat: 8AM – 8PM',
      'site-location': content.contact.location
    };

    // Update elements
    Object.entries(mapping).forEach(([key, value]) => {
      const els = document.querySelectorAll(`[data-content="${key}"]`);
      els.forEach(el => {
        if (el.tagName === 'A' && key === 'site-phone') {
          el.href = `tel:${value}`;
          el.textContent = value;
        } else {
          el.textContent = value;
        }
      });
    });

    // Update nav CTA
    const navCta = document.querySelector('.nav-cta');
    if (navCta && content.navigation) {
      navCta.textContent = content.navigation.ctaLabel || navCta.textContent;
      navCta.setAttribute('href', content.navigation.ctaLink || navCta.getAttribute('href'));
    }

    // Update brand logo, name, and tagline
    const logoIcons = document.querySelectorAll('.logo-icon');
    logoIcons.forEach(icon => {
      if (content.brand.logoImage) {
        icon.innerHTML = `<img src="${content.brand.logoImage}" alt="Danu Logo">`;
      } else {
        icon.innerHTML = `<i class="fas fa-bone"></i>`;
      }
    });
    const logoMains = document.querySelectorAll('.logo-main');
    logoMains.forEach(el => el.textContent = content.brand.name || el.textContent);
    const logoSubs = document.querySelectorAll('.logo-sub');
    logoSubs.forEach(el => el.textContent = content.brand.tagline || el.textContent);

    // Populate doctors if on doctors page
    if (window.location.pathname.includes('doctors.html')) {
      populateDoctors(content.specialists || []);
    }

    // Populate contact services if on contact page
    if (window.location.pathname.includes('contact.html')) {
      populateContactServices(content.contact?.services || []);
    }

    // Update footer socials
    const socialLinks = document.querySelectorAll('[data-social]');
    socialLinks.forEach((link) => {
      const key = link.getAttribute('data-social');
      const targetUrl = content.social?.[key];
      if (targetUrl) {
        link.href = targetUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.addEventListener('click', (e) => {
          window.open(targetUrl, '_blank');
          e.preventDefault();
        });
      } else {
        link.removeAttribute('href');
      }
    });
  }

  function populateContactServices(services) {
    const select = document.getElementById('service');
    if (!select) return;
    // Remove existing dynamic options
    while (select.options.length > 1) {
      select.remove(1);
    }
    services.forEach((label) => {
      const option = document.createElement('option');
      option.value = label;
      option.textContent = label;
      select.appendChild(option);
    });
  }

  function populateDoctors(doctors) {
    const doctorsGrid = document.querySelector('.doctors-grid');
    if (!doctorsGrid) return;

    doctorsGrid.innerHTML = doctors.map((doctor, index) => `
      <div class="doctor-card">
        <div class="doctor-img-wrap">
          <img src="${doctor.photo}" alt="${doctor.name}"/>
        </div>
        <div class="doctor-info">
          <h3>${doctor.name}</h3>
          <span>${doctor.role}</span>
          <p>${doctor.bio}</p>
          ${(doctor.linkedin || doctor.email) ? `
            <div class="doctor-social">
              ${doctor.linkedin ? `<a href="${doctor.linkedin}" target="_blank" aria-label="LinkedIn profile of ${doctor.name}"><i class="fab fa-linkedin"></i></a>` : ''}
              ${doctor.email ? `<a href="mailto:${doctor.email}" aria-label="Email ${doctor.name}"><i class="fas fa-envelope"></i></a>` : ''}
            </div>
          ` : ''}
          <a href="contact.html" class="btn btn-primary">Book Consultation</a>
        </div>
      </div>
    `).join('');
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Back to top button
  const backToTopBtn = document.createElement('button');
  backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document.querySelectorAll('.service-card, .doctor-card, .testimonial-card, .value-card').forEach(el => {
    observer.observe(el);
  });

  // Contact form handling
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Collect form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      data.timestamp = new Date().toISOString();
      data.id = Date.now().toString();
      
      // Save to localStorage
      const submissions = JSON.parse(localStorage.getItem('danu-submissions') || '[]');
      submissions.push(data);
      localStorage.setItem('danu-submissions', JSON.stringify(submissions));
      
      // Show success message
      const successMsg = document.createElement('div');
      successMsg.className = 'form-success';
      successMsg.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <h3>Thank you for contacting us!</h3>
        <p>We'll get back to you within 24 hours.</p>
      `;
      
      this.parentElement.appendChild(successMsg);
      this.reset();
      
      // Remove message after 5 seconds
      setTimeout(() => {
        successMsg.remove();
      }, 5000);
      
      // Notify admin if logged in
      if (window.location.pathname.includes('/admin/')) {
        window.dispatchEvent(new Event('storage'));
      }
    });
  }

  // Search/filter functionality
  function initializeSearch() {
    const searchInput = document.querySelector('#search-input');
    const serviceCards = document.querySelectorAll('.service-card');
    const doctorCards = document.querySelectorAll('.doctor-card');

    if (searchInput) {
      searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        
        // Filter services
        serviceCards.forEach(card => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(query) ? '' : 'none';
        });
        
        // Filter doctors
        doctorCards.forEach(card => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(query) ? '' : 'none';
        });
      });
    }
  }

  // Appointment booking modal
  function createBookingModal() {
    const modal = document.createElement('div');
    modal.className = 'booking-modal';
    modal.innerHTML = `
      <div class="booking-modal-content">
        <button class="booking-modal-close">&times;</button>
        <h3>Book an Appointment</h3>
        <form class="booking-form">
          <div class="form-group">
            <label for="booking-name">Full Name</label>
            <input type="text" id="booking-name" required>
          </div>
          <div class="form-group">
            <label for="booking-phone">Phone</label>
            <input type="tel" id="booking-phone" required>
          </div>
          <div class="form-group">
            <label for="booking-service">Service</label>
            <select id="booking-service" required>
              <option value="">Select a service</option>
              <option value="joint-replacement">Joint Replacement</option>
              <option value="spine-surgery">Spine Surgery</option>
              <option value="sports-medicine">Sports Medicine</option>
              <option value="physiotherapy">Physiotherapy</option>
              <option value="fracture-care">Fracture Care</option>
              <option value="pediatric">Pediatric Orthopedics</option>
            </select>
          </div>
          <div class="form-group">
            <label for="booking-date">Preferred Date</label>
            <input type="date" id="booking-date" required>
          </div>
          <div class="form-group">
            <label for="booking-message">Additional Notes</label>
            <textarea id="booking-message" rows="3"></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Book Appointment</button>
        </form>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    modal.querySelector('.booking-modal-close').addEventListener('click', () => {
      modal.classList.remove('show');
    });
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('show');
      }
    });
    
    // Handle form submission
    modal.querySelector('.booking-form').addEventListener('submit', (e) => {
      e.preventDefault();
      modal.classList.remove('show');
      showToast('Appointment request submitted! We\'ll contact you soon.');
    });
    
    return modal;
  }

  // Toast notification
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast show';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Initialize everything
  document.addEventListener('DOMContentLoaded', () => {
    populateContent();
    initializeSearch();
    const bookingModal = createBookingModal();
    
    // Add booking triggers
    document.querySelectorAll('.book-appointment-btn, .btn-primary[href*="contact"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        bookingModal.classList.add('show');
      });
    });
  });

  // Re-populate content when admin updates
  window.addEventListener('storage', (e) => {
    if (e.key === 'danu-content') {
      populateContent();
    }
  });

})();
