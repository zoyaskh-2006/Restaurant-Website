/**
* Template Name: Restaurantly
* Template URL: https://bootstrapmade.com/restaurantly-restaurant-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToggle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
  mobileNavToggleBtn.addEventListener('click', mobileNavToggle);
}

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

if (scrollTop) {
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Smooth scrolling for internal links
   */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerOffset = 80; // Adjust for fixed header height
        const elementPosition = target.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();

// Helper function to show error messages
function showError(element, message) {
  if (element) {
    element.textContent = message;
    element.style.display = "block";
  }
}

// Helper function to show success messages
function showSuccess(element, message) {
  if (element) {
    element.textContent = message;
    element.style.display = "block";
  }
}

document.querySelectorAll(".php-email-form:not(#book-table-form)").forEach(form => {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const errorMessage = this.querySelector(".error-message");
    const successMessage = this.querySelector(".sent-message");
    const loading = this.querySelector(".loading");
    const submitButton = this.querySelector('button[type="submit"]');

    // Reset and hide messages initially
    if (errorMessage) {
      errorMessage.textContent = "";
      errorMessage.style.display = "none";
    }
    if (successMessage) {
      successMessage.textContent = "";
      successMessage.style.display = "none";
    }

    // Check if it's the contact form (has subject field)
    const isContactForm = this.querySelector('input[name="subject"]');

    if (isContactForm) {
      // Contact form validation
      const name = this.querySelector('input[name="name"]');
      const email = this.querySelector('input[name="email"]');
      const subject = this.querySelector('input[name="subject"]');
      const message = this.querySelector('textarea[name="message"]');

      if (!name || !name.value.trim()) {
        showError(errorMessage, "Please enter your name.");
        name.focus();
        return;
      }

      if (!email || !email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showError(errorMessage, "Please enter a valid email address.");
        email.focus();
        return;
      }

      if (!subject || !subject.value.trim()) {
        showError(errorMessage, "Please enter a subject.");
        subject.focus();
        return;
      }

      if (!message || !message.value.trim()) {
        showError(errorMessage, "Please enter your message.");
        message.focus();
        return;
      }

      // If validation passes, show success
      showSuccess(successMessage, "Your message has been sent. Thank you!");
      form.reset();
      
    } else {
      // Newsletter form (simple email validation)
      const email = this.querySelector('input[name="email"]');

      if (!email || !email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showError(errorMessage, "Please enter a valid email address.");
        email.focus();
        return;
      }

      showSuccess(successMessage, "Thank you for subscribing!");
      form.reset();
    }
  });
});

const bookingForm = document.querySelector('#book-table-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const timeSelect = bookingForm.querySelector('#time');
    const errorMessage = bookingForm.querySelector('.error-message');
    const successMessage = bookingForm.querySelector('.sent-message');
    const loading = bookingForm.querySelector('.loading');

    if (errorMessage) {
      errorMessage.style.display = 'none';
      errorMessage.textContent = '';
    }

    if (!timeSelect || !timeSelect.value) {
      if (errorMessage) {
        errorMessage.style.display = 'block';
        errorMessage.textContent = 'Please select a booking time between 11:00 AM and 11:00 PM.';
      }
      if (timeSelect) timeSelect.focus();
      return;
    }

    if (loading) {
      loading.style.display = 'none';
    }
    if (successMessage) {
      successMessage.style.display = 'block';
      successMessage.textContent = 'The table is booked successfully.';
    }
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.style.display = 'none';
    }
    bookingForm.reset();
  });
}

const reservationTimeInput = document.getElementById('time');
if (reservationTimeInput) {
  const startMinutes = 11 * 60;
  const endMinutes = 23 * 60;

  reservationTimeInput.innerHTML = '<option value="" disabled selected>Select a time</option>';

  for (let minutes = startMinutes; minutes <= endMinutes; minutes += 30) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours < 12 ? 'AM' : 'PM';
    const displayHour = ((hours + 11) % 12) + 1;
    const value = `${String(displayHour).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    reservationTimeInput.appendChild(option);
  }
}