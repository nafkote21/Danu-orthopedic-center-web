// Admin credentials
const ADMIN_EMAIL = "admin@danuortho.com";
const ADMIN_PASSWORD = "DanuCare!2024";
const AUTH_KEY = "danu-admin-auth";

// DOM elements
const toastEl = document.getElementById("toast");
const loginContainer = document.getElementById("loginContainer");
const adminContainer = document.getElementById("adminContainer");
const loginForm = document.getElementById("loginForm");
const logoutBtn = document.getElementById("logout-btn");
const resetBtn = document.getElementById("reset-btn");
const contentForm = document.getElementById("contentForm");
const brandLogoUpload = document.getElementById("brand-logo-upload");
const brandLogoDataField = document.getElementById("brand-logo-data");
const brandLogoPreview = document.getElementById("brand-logo-preview");
const brandLogoClearBtn = document.getElementById("brand-logo-clear");

// Toast notification
function showToast(message, type = "success") {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.className = `toast ${type}`;
  toastEl.classList.remove("hidden");
  setTimeout(() => toastEl.classList.add("hidden"), 4000);
}

// Authentication helpers
function isAuthenticated() {
  return localStorage.getItem(AUTH_KEY) === "true";
}

function setAuthenticated(value) {
  localStorage.setItem(AUTH_KEY, value ? "true" : "false");
}

function toggleAccess(isLoggedIn) {
  loginContainer?.classList.toggle("hidden", isLoggedIn);
  adminContainer?.classList.toggle("hidden", !isLoggedIn);
}

// Parse textarea lines into arrays
function parseLines(textareaValue, separator = "|") {
  return textareaValue
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split(separator).map((part) => part.trim()));
}

// Convert arrays back to textarea lines
function arrayToLines(arr, joiner = " | ") {
  return arr.map((item) => (Array.isArray(item) ? item.join(joiner) : item)).join("\n");
}

function setFieldValue(id, value = "") {
  const el = document.getElementById(id);
  if (el) {
    el.value = value ?? "";
  }
  return el;
}

function getFieldValue(id) {
  const el = document.getElementById(id);
  return el ? el.value : null;
}

function updateBrandLogoPreview(src) {
  if (!brandLogoPreview) return;
  const img = brandLogoPreview.querySelector("img");
  const hint = brandLogoPreview.querySelector("p");
  if (src) {
    img.src = src;
    brandLogoPreview.classList.add("has-image");
    if (hint) hint.textContent = "Logo image uploaded";
  } else {
    img.src = "";
    brandLogoPreview.classList.remove("has-image");
    if (hint) hint.textContent = "📷 Click to upload a logo image (PNG/SVG)";
  }
}

// Populate form with current content
function fillForm(content) {
  if (!contentForm) return;

  // Brand
  if (brandLogoDataField) {
    brandLogoDataField.value = content.brand.logoImage || "";
    updateBrandLogoPreview(brandLogoDataField.value);
  }
  const brandNameEl = document.getElementById("brand-name");
  if (brandNameEl) brandNameEl.value = content.brand.name || "";
  const brandTaglineEl = document.getElementById("brand-tagline");
  if (brandTaglineEl) brandTaglineEl.value = content.brand.tagline || "";

  // Hero
  setFieldValue("hero-tagline", content.hero.tagline || "");
  setFieldValue("hero-title", content.hero.title || "");
  setFieldValue("hero-description", content.hero.description || "");
  setFieldValue("hero-phone", content.hero.phone || "");
  setFieldValue("hero-image", content.hero.image || "");
  setFieldValue("hero-patients", content.hero.highlights.patients || "");
  setFieldValue("hero-specialists", content.hero.highlights.specialists || "");
  setFieldValue("hero-rating", content.hero.highlights.rating || "");

  // About
  setFieldValue("about-description", content.about.description || "");
  const aboutHighlightsEl = document.getElementById("about-highlights-lines");
  if (aboutHighlightsEl) aboutHighlightsEl.value = (content.about.highlights || []).join("\n");
  const aboutProgramsEl = document.getElementById("about-programs-lines");
  if (aboutProgramsEl) aboutProgramsEl.value = (content.about.programs || []).join("\n");

  // Services
  const servicesEl = document.getElementById("services-lines");
  if (servicesEl) {
    servicesEl.value = arrayToLines(
      (content.services || []).map((item) => [item.icon, item.title, item.description])
    );
  }

  // Specialists
  const specialistsEl = document.getElementById("specialists-lines");
  if (specialistsEl) {
    specialistsEl.value = arrayToLines(
      (content.specialists || []).map((item) => [item.name, item.role, item.bio, item.photo])
    );
  }

  // Facilities
  const facilitiesEl = document.getElementById("facilities-lines");
  if (facilitiesEl) {
    facilitiesEl.value = arrayToLines(
      (content.facilities || []).map((item) => [item.title, item.image])
    );
  }

  // Testimonials
  const testimonialsEl = document.getElementById("testimonials-lines");
  if (testimonialsEl) {
    testimonialsEl.value = arrayToLines(
      (content.testimonials || []).map((item) => [item.quote, item.name])
    );
  }

  // Contact
  setFieldValue("contact-title", content.contact.title || "");
  setFieldValue("contact-description", content.contact.description || "");
  setFieldValue("contact-phone", content.contact.phone || "");
  setFieldValue("contact-emergency", content.contact.emergency || "");
  setFieldValue("contact-email", content.contact.email || "");
  setFieldValue("contact-location", content.contact.location || "");
  const contactServicesEl = document.getElementById("contact-services");
  if (contactServicesEl) {
    contactServicesEl.value = (content.contact.services || []).join("\n");
  }

  // Navigation CTA
  // Removed: CTA fields are no longer editable
  setFieldValue("social-facebook", content.social?.facebook || "");
  setFieldValue("social-telegram", content.social?.telegram || "");
  setFieldValue("social-instagram", content.social?.instagram || "");
  setFieldValue("social-youtube", content.social?.youtube || "");

  // CTA
  setFieldValue("cta-title", content.cta.title || "");
  setFieldValue("cta-subtitle", content.cta.subtitle || "");
  setFieldValue("cta-phone-label", content.cta.phoneLabel || "");
  setFieldValue("cta-phone", content.cta.phone || "");
}

// Handle form submission
function handleFormSubmit(event) {
  event.preventDefault();
  const content = window.danuContent.getContent();

  // Update content object from form values
  if (brandLogoDataField) {
    content.brand.logoImage = brandLogoDataField.value || content.brand.logoImage || "";
  }
  const brandNameValue = getFieldValue("brand-name");
  if (brandNameValue !== null) content.brand.name = brandNameValue || content.brand.name;
  const brandTaglineValue = getFieldValue("brand-tagline");
  if (brandTaglineValue !== null) content.brand.tagline = brandTaglineValue || content.brand.tagline;

  const heroFields = [
    ["hero-tagline", "tagline"],
    ["hero-title", "title"],
    ["hero-description", "description"],
    ["hero-phone", "phone"],
    ["hero-image", "image"]
  ];
  heroFields.forEach(([id, key]) => {
    const val = getFieldValue(id);
    if (val !== null) content.hero[key] = val || content.hero[key];
  });
  const highlightPatients = getFieldValue("hero-patients");
  if (highlightPatients !== null) content.hero.highlights.patients = highlightPatients || content.hero.highlights.patients;
  const highlightSpecialists = getFieldValue("hero-specialists");
  if (highlightSpecialists !== null) content.hero.highlights.specialists = highlightSpecialists || content.hero.highlights.specialists;
  const highlightRating = getFieldValue("hero-rating");
  if (highlightRating !== null) content.hero.highlights.rating = highlightRating || content.hero.highlights.rating;

  const aboutDescVal = getFieldValue("about-description");
  if (aboutDescVal !== null) content.about.description = aboutDescVal || content.about.description;
  const aboutHighlightsField = document.getElementById("about-highlights-lines");
  if (aboutHighlightsField) {
    content.about.highlights = aboutHighlightsField.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }
  const aboutProgramsField = document.getElementById("about-programs-lines");
  if (aboutProgramsField) {
    content.about.programs = aboutProgramsField.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }

  const servicesField = document.getElementById("services-lines");
  if (servicesField) {
    content.services = parseLines(servicesField.value).map(([icon, title, description]) => ({
      icon,
      title,
      description
    }));
  }

  const specialistsField = document.getElementById("specialists-lines");
  if (specialistsField) {
    content.specialists = parseLines(specialistsField.value).map(([name, role, bio, photo]) => ({
      name,
      role,
      bio,
      photo
    }));
  }

  const facilitiesField = document.getElementById("facilities-lines");
  if (facilitiesField) {
    content.facilities = parseLines(facilitiesField.value).map(([title, image]) => ({
      title,
      image
    }));
  }

  const testimonialsField = document.getElementById("testimonials-lines");
  if (testimonialsField) {
    content.testimonials = parseLines(testimonialsField.value).map(([quote, name]) => ({
      quote,
      name
    }));
  }

  const contactFields = [
    ["contact-title", "title"],
    ["contact-description", "description"],
    ["contact-phone", "phone"],
    ["contact-emergency", "emergency"],
    ["contact-email", "email"],
    ["contact-location", "location"]
  ];
  contactFields.forEach(([id, key]) => {
    const val = getFieldValue(id);
    if (val !== null) content.contact[key] = val || content.contact[key];
  });

  const contactServicesField = document.getElementById("contact-services");
  if (contactServicesField) {
    const services = contactServicesField.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    content.contact.services = services;
  }

  const navCtaLabel = getFieldValue("nav-cta-label");
  const navCtaLink = getFieldValue("nav-cta-link");
  // Removed: CTA fields are no longer editable, so don't update
  // if (!content.navigation) content.navigation = {};
  // if (navCtaLabel !== null) content.navigation.ctaLabel = navCtaLabel || content.navigation.ctaLabel;
  // if (navCtaLink !== null) content.navigation.ctaLink = navCtaLink || content.navigation.ctaLink;

  const socialFields = [
    ["social-facebook", "facebook"],
    ["social-telegram", "telegram"],
    ["social-instagram", "instagram"],
    ["social-youtube", "youtube"]
  ];
  if (!content.social) content.social = {};
  socialFields.forEach(([id, key]) => {
    const val = getFieldValue(id);
    if (val !== null) content.social[key] = val.trim();
  });

  const ctaFields = [
    ["cta-title", "title"],
    ["cta-subtitle", "subtitle"],
    ["cta-phone-label", "phoneLabel"],
    ["cta-phone", "phone"]
  ];
  ctaFields.forEach(([id, key]) => {
    const val = getFieldValue(id);
    if (val !== null) content.cta[key] = val || content.cta[key];
  });

  window.danuContent.setContent(content);
  showToast("Changes saved. Refresh the public site to view updates.");
}

// Handle login
function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value.trim();

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    setAuthenticated(true);
    toggleAccess(true);
    fillForm(window.danuContent.getContent());
    loadSubmissions();
    loadDoctors();
    showToast("Logged in successfully");
    loginForm.reset();
  } else {
    showToast("Invalid admin credentials", "error");
  }
}

// Handle logout
function handleLogout() {
  setAuthenticated(false);
  toggleAccess(false);
  showToast("Logged out", "success");
}

// Handle reset to defaults
function handleReset() {
  if (confirm("Are you sure you want to reset all content to defaults? This cannot be undone.")) {
    window.danuContent.reset();
    fillForm(window.danuContent.getContent());
    showToast("Reset to default content");
  }
}

// Load and display submissions
function loadSubmissions() {
  const submissions = JSON.parse(localStorage.getItem('danu-submissions') || '[]');
  const container = document.getElementById('submissions-container');
  
  if (submissions.length === 0) {
    container.innerHTML = '<p>No submissions yet.</p>';
    return;
  }
  
  const html = submissions.map(sub => {
    const date = new Date(sub.timestamp).toLocaleString();
    return `
      <div class="submission-card">
        <div class="submission-header">
          <strong>${sub.name || 'N/A'}</strong>
          <span class="submission-date">${date}</span>
        </div>
        <div class="submission-details">
          <p><strong>Email:</strong> ${sub.email || 'N/A'}</p>
          <p><strong>Phone:</strong> ${sub.phone || 'N/A'}</p>
          <p><strong>Service:</strong> ${sub.service || 'N/A'}</p>
          <p><strong>Message:</strong> ${sub.message || 'N/A'}</p>
        </div>
      </div>
    `;
  }).join('');
  
  container.innerHTML = html;
}

// Export submissions to CSV
function exportSubmissions() {
  const submissions = JSON.parse(localStorage.getItem('danu-submissions') || '[]');
  if (submissions.length === 0) {
    showToast('No submissions to export', 'error');
    return;
  }
  
  const headers = ['Name', 'Email', 'Phone', 'Service', 'Message', 'Date'];
  const csv = [
    headers.join(','),
    ...submissions.map(sub => [
      `"${sub.name || ''}"`,
      `"${sub.email || ''}"`,
      `"${sub.phone || ''}"`,
      `"${sub.service || ''}"`,
      `"${(sub.message || '').replace(/"/g, '""')}"`,
      `"${new Date(sub.timestamp).toLocaleString()}"`
    ].join(','))
  ].join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `danu-submissions-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  
  showToast('Submissions exported');
}

// Clear all submissions
function clearSubmissions() {
  if (confirm('Are you sure you want to delete all submissions? This cannot be undone.')) {
    localStorage.removeItem('danu-submissions');
    loadSubmissions();
    showToast('All submissions cleared');
  }
}

// Doctors Management
let currentEditingDoctor = null;

function loadDoctors() {
  const content = window.danuContent.getContent();
  const doctorsList = document.getElementById('doctors-list');
  
  if (!doctorsList) return;
  
  const defaultDoctors = window.danuContent?.defaultContent?.specialists || [];
  let doctors = Array.isArray(content.specialists) ? [...content.specialists] : [];
  
  if (!doctors.length) {
    doctors = [...defaultDoctors];
    if (doctors.length) {
      content.specialists = [...doctors];
      window.danuContent.setContent(content);
    }
  }
  
  if (doctors.length === 0) {
    doctorsList.innerHTML = '<p>No doctors added yet. Click "+ Add New Doctor" to get started.</p>';
    return;
  }
  
  doctorsList.innerHTML = doctors.map((doctor, index) => `
    <div class="doctor-item">
      <img src="${doctor.photo}" alt="${doctor.name}" />
      <div class="doctor-item-info">
        <h4>${doctor.name}</h4>
        <p>${doctor.role}</p>
      </div>
      <div class="doctor-item-actions">
        <button class="btn btn-ghost" onclick="window.editDoctor(${index})">✏️ Edit</button>
        <button class="btn btn-ghost" onclick="window.deleteDoctor(${index})">🗑️ Delete</button>
      </div>
    </div>
  `).join('');
}

function openDoctorModal(doctor = null) {
  console.log('openDoctorModal called with:', doctor);
  const modal = document.getElementById('doctor-modal');
  const form = document.getElementById('doctor-form');
  const title = document.getElementById('doctor-modal-title');
  
  if (!modal || !form || !title) {
    console.error('Modal elements not found');
    return;
  }
  
  currentEditingDoctor = doctor;
  
  if (doctor) {
    title.textContent = 'Edit Doctor';
    document.getElementById('doctor-id').value = doctor.id || '';
    document.getElementById('doctor-name').value = doctor.name || '';
    document.getElementById('doctor-specialty').value = doctor.role || '';
    document.getElementById('doctor-bio').value = doctor.bio || '';
    document.getElementById('doctor-linkedin').value = doctor.linkedin || '';
    document.getElementById('doctor-email').value = doctor.email || '';
    
    const preview = document.getElementById('doctor-photo-preview');
    const img = preview.querySelector('img');
    img.src = doctor.photo || '';
    if (doctor.photo) {
      preview.classList.add('has-image');
    }
  } else {
    title.textContent = 'Add New Doctor';
    form.reset();
    const preview = document.getElementById('doctor-photo-preview');
    preview.classList.remove('has-image');
  }
  
  modal.classList.remove('hidden');
  modal.classList.add('show');
  console.log('Modal should be visible now');
}

function closeDoctorModal() {
  console.log('closeDoctorModal called');
  const modal = document.getElementById('doctor-modal');
  if (modal) {
    modal.classList.remove('show');
    modal.classList.add('hidden');
  }
  currentEditingDoctor = null;
}

function editDoctor(index) {
  const content = window.danuContent.getContent();
  const doctor = content.specialists[index];
  openDoctorModal({ ...doctor, index });
}

function deleteDoctor(index) {
  if (confirm('Are you sure you want to delete this doctor?')) {
    const content = window.danuContent.getContent();
    content.specialists.splice(index, 1);
    window.danuContent.setContent(content);
    loadDoctors();
    showToast('Doctor deleted successfully');
  }
}

function saveDoctor(formData) {
  console.log('saveDoctor called with formData:', formData);
  const content = window.danuContent.getContent();
  const doctor = {
    id: formData.get('doctor-id') || Date.now().toString(),
    name: formData.get('doctor-name'),
    role: formData.get('doctor-specialty'),
    bio: formData.get('doctor-bio'),
    linkedin: formData.get('doctor-linkedin'),
    email: formData.get('doctor-email'),
    photo: formData.get('doctor-photo-data') || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80'
  };
  
  console.log('Doctor object created:', doctor);
  
  if (currentEditingDoctor && currentEditingDoctor.index !== undefined) {
    content.specialists[currentEditingDoctor.index] = doctor;
    console.log('Updating existing doctor at index:', currentEditingDoctor.index);
  } else {
    content.specialists.push(doctor);
    console.log('Adding new doctor');
  }
  
  window.danuContent.setContent(content);
  loadDoctors();
  closeDoctorModal();
  showToast(currentEditingDoctor ? 'Doctor updated successfully' : 'Doctor added successfully');
}

// Initialize admin panel
function initAdmin() {
  if (!window?.danuContent) {
    console.error("Content object not available");
    return;
  }

  const loggedIn = isAuthenticated();
  toggleAccess(loggedIn);
  if (loggedIn) {
    fillForm(window.danuContent.getContent());
    loadSubmissions();
    loadDoctors();
  }

  loginForm?.addEventListener("submit", handleLogin);
  logoutBtn?.addEventListener("click", handleLogout);
  resetBtn?.addEventListener("click", handleReset);
  contentForm?.addEventListener("submit", handleFormSubmit);
  
  // Tab switching
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      switchTab(target);
    });
  });

  // Open URL buttons
  document.querySelectorAll('[data-open-url]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-url');
      const input = document.getElementById(id);
      if (input && input.value) {
        window.open(input.value, '_blank');
      }
    });
  });
  
  // Doctors management handlers
  const doctorForm = document.getElementById('doctor-form');
  
  console.log('Setting up doctors management handlers');
  
  // Doctor form submission
  if (doctorForm) {
    doctorForm.addEventListener('submit', (e) => {
      console.log('Doctor form submitted');
      e.preventDefault();
      const formData = new FormData(e.target);
      saveDoctor(formData);
    });
  }
  
  // Brand logo upload handling
  if (brandLogoUpload && brandLogoDataField) {
    brandLogoUpload.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result;
        if (typeof result === 'string') {
          brandLogoDataField.value = result;
          updateBrandLogoPreview(result);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (brandLogoClearBtn && brandLogoDataField) {
    brandLogoClearBtn.addEventListener('click', () => {
      if (brandLogoUpload) brandLogoUpload.value = '';
      brandLogoDataField.value = '';
      updateBrandLogoPreview('');
    });
  }

  // Photo upload preview
  const photoInput = document.getElementById('doctor-photo');
  const photoPreview = document.getElementById('doctor-photo-preview');
  const photoDataField = document.getElementById('doctor-photo-data');
  
  photoInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = photoPreview.querySelector('img');
        img.src = e.target.result;
        photoPreview.classList.add('has-image');
        
        // Store base64 image in hidden field
        photoDataField.value = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
  
  // Refresh submissions when storage changes
  window.addEventListener('storage', (e) => {
    if (e.key === 'danu-submissions') {
      loadSubmissions();
    }
  });
}

// Tab switching function
function switchTab(tab) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.getElementById(`${tab}-section`).classList.add('active');
}

// Start when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAdmin);
} else {
  initAdmin();
}

// Expose helpers for inline handlers
window.editDoctor = editDoctor;
window.deleteDoctor = deleteDoctor;
window.openDoctorModal = openDoctorModal;
window.closeDoctorModal = closeDoctorModal;
