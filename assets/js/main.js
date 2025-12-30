// Enhanced theme toggling with proper persistence and UI updates
(function () {
  const body = document.body;
  const toggleBtn = document.getElementById("themeToggle");

  // Initialize theme
  function initTheme() {
    const stored = localStorage.getItem("hospital_theme");
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? 'dark' : 'light');
    
    setTheme(theme);
  }

  // Set theme and update UI
  function setTheme(theme) {
    body.setAttribute("data-theme", theme);
    localStorage.setItem("hospital_theme", theme);
    
    if (toggleBtn) {
      const icon = toggleBtn.querySelector('.btn__icon');
      const label = toggleBtn.querySelector('.btn__label');
      
      if (theme === 'dark') {
        icon.textContent = '☀️';
        label.textContent = 'Light mode';
      } else {
        icon.textContent = '🌙';
        label.textContent = 'Dark mode';
      }
    }
  }

  // Toggle theme
  function toggleTheme() {
    const current = body.getAttribute("data-theme") || 'light';
    const newTheme = current === "light" ? "dark" : "light";
    setTheme(newTheme);
  }

  // Event listeners
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleTheme);
  }

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem("hospital_theme")) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // Initialize on load
  initTheme();

  // Update metrics with real data from stores
  function updateMetrics() {
    // Get data from localStorage
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');

    const patientsEl = document.getElementById("metricPatients");
    const doctorsEl = document.getElementById("metricDoctors");
    const appointmentsEl = document.getElementById("metricAppointments");
    const revenueEl = document.getElementById("metricRevenue");

    if (patientsEl) {
      animateNumber(patientsEl, patients.length);
    }

    if (doctorsEl) {
      animateNumber(doctorsEl, doctors.length);
    }

    if (appointmentsEl) {
      animateNumber(appointmentsEl, appointments.length);
    }

    if (revenueEl) {
      const totalRevenue = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
      animateNumber(revenueEl, totalRevenue);
      // Format as currency after animation
      setTimeout(() => {
        revenueEl.textContent = '₹' + totalRevenue.toLocaleString('en-IN');
      }, 650);
    }
  }

  // Number animation helper
  function animateNumber(el, target) {
    if (!el) return;
    let value = 0;
    const duration = 600;
    const start = performance.now();

    const step = (ts) => {
      const progress = Math.min((ts - start) / duration, 1);
      value = Math.floor(target * progress);
      el.textContent = value.toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Update metrics when page loads
  document.addEventListener('DOMContentLoaded', updateMetrics);
  
  // Also update immediately if DOM is already loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateMetrics);
  } else {
    updateMetrics();
  }
})();