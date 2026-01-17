// Portfolio Website JavaScript
// Enhanced navigation and interactive features

document.addEventListener("DOMContentLoaded", function () {
  // Initialize core functionality
  initFormValidation();
  initSmoothScrolling();
  initSkillBars();
  initMobileMenu();
  initScrollToTop();
});

// Form Validation
function initFormValidation() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Clear previous errors
    clearErrors();

    // Validate form
    const isValid = validateForm();

    if (isValid) {
      // Simulate form submission
      showFormStatus(
        "success",
        "Thank you for your message! I will get back to you soon.",
      );
      contactForm.reset();
    } else {
      showFormStatus("error", "Please correct the errors below and try again.");
    }
  });

  // Real-time validation
  const inputs = contactForm.querySelectorAll("input, textarea, select");
  inputs.forEach((input) => {
    input.addEventListener("blur", function () {
      validateField(this);
    });

    input.addEventListener("input", function () {
      clearFieldError(this);
    });
  });
}

function validateForm() {
  const form = document.getElementById("contactForm");
  let isValid = true;

  // Required fields
  const requiredFields = ["name", "email", "subject", "message"];

  requiredFields.forEach((fieldName) => {
    const field = form.querySelector(`[name="${fieldName}"]`);
    if (!validateField(field)) {
      isValid = false;
    }
  });

  return isValid;
}

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.name;
  let isValid = true;
  let errorMessage = "";

  // Required field validation
  if (field.hasAttribute("required") && !value) {
    errorMessage = `${getFieldLabel(fieldName)} is required.`;
    isValid = false;
  }
  // Email validation
  else if (fieldName === "email" && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      errorMessage = "Please enter a valid email address.";
      isValid = false;
    }
  }
  // Minimum length validation
  else if (fieldName === "message" && value && value.length < 10) {
    errorMessage = "Message must be at least 10 characters long.";
    isValid = false;
  }
  // Name validation
  else if (fieldName === "name" && value && value.length < 2) {
    errorMessage = "Name must be at least 2 characters long.";
    isValid = false;
  }

  if (!isValid) {
    showFieldError(field, errorMessage);
  } else {
    clearFieldError(field);
  }

  return isValid;
}

function showFieldError(field, message) {
  const errorElement = document.getElementById(`${field.name}Error`);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = "block";
  }

  field.style.borderColor = "#dc3545";
}

function clearFieldError(field) {
  const errorElement = document.getElementById(`${field.name}Error`);
  if (errorElement) {
    errorElement.textContent = "";
    errorElement.style.display = "none";
  }

  field.style.borderColor = "rgba(255, 255, 255, 0.1)";
}

function clearErrors() {
  const errorElements = document.querySelectorAll(".error-message");
  errorElements.forEach((error) => {
    error.textContent = "";
    error.style.display = "none";
  });

  const inputs = document.querySelectorAll("input, textarea, select");
  inputs.forEach((input) => {
    input.style.borderColor = "rgba(255, 255, 255, 0.1)";
  });
}

function getFieldLabel(fieldName) {
  const labels = {
    name: "Identifier",
    email: "Return Node",
    subject: "Mission Subject",
    message: "Transmission Details",
  };
  return labels[fieldName] || fieldName;
}

function showFormStatus(type, message) {
  const statusElement = document.getElementById("formStatus");
  if (statusElement) {
    statusElement.className = `form-status ${type}`;
    statusElement.textContent = message;
    statusElement.style.display = "block";

    // Hide status after 5 seconds
    setTimeout(() => {
      statusElement.style.display = "none";
    }, 5000);
  }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// Animate Skill Bars on Scroll
function initSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const skillBar = entry.target;
          const width = skillBar.style.width;
          skillBar.style.width = "0%";

          setTimeout(() => {
            skillBar.style.width = width;
          }, 200);

          observer.unobserve(skillBar);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  skillBars.forEach((bar) => {
    observer.observe(bar);
  });
}

// Project Card Interactions - Handled via CSS

// Enhanced Mobile Menu Toggle
function initMobileMenu() {
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const body = document.body;

  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      // Toggle active class on button
      this.classList.toggle("active");

      // Toggle active class on nav links
      navLinks.classList.toggle("active");

      // Update aria-expanded attribute
      const isExpanded = navLinks.classList.contains("active");
      this.setAttribute("aria-expanded", isExpanded);

      // Prevent body scroll when menu is open
      if (navLinks.classList.contains("active")) {
        body.style.overflow = "hidden";
      } else {
        body.style.overflow = "";
      }
    });

    // Close menu when clicking on a link
    const navLinkItems = navLinks.querySelectorAll("a");
    navLinkItems.forEach((link) => {
      link.addEventListener("click", function () {
        mobileMenuToggle.classList.remove("active");
        navLinks.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        body.style.overflow = "";
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      if (
        !mobileMenuToggle.contains(event.target) &&
        !navLinks.contains(event.target)
      ) {
        mobileMenuToggle.classList.remove("active");
        navLinks.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        body.style.overflow = "";
      }
    });

    // Close menu on window resize if screen becomes larger
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        mobileMenuToggle.classList.remove("active");
        navLinks.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        body.style.overflow = "";
      }
    });

    // Close menu on escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navLinks.classList.contains("active")) {
        mobileMenuToggle.classList.remove("active");
        navLinks.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        body.style.overflow = "";
      }
    });
  }
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Scroll to Top Functionality
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Enhanced Scroll to Top Functionality
function initScrollToTop() {
  const scrollButton = document.createElement("button");
  scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollButton.className = "scroll-to-top";
  scrollButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00f2ff 0%, #39ff14 100%);
        color: #0a0b10;
        border: none;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(0, 242, 255, 0.3);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;

  scrollButton.addEventListener("click", scrollToTop);
  document.body.appendChild(scrollButton);

  // Show/hide button based on scroll position
  window.addEventListener(
    "scroll",
    debounce(() => {
      if (window.pageYOffset > 300) {
        scrollButton.style.opacity = "1";
        scrollButton.style.visibility = "visible";
      } else {
        scrollButton.style.opacity = "0";
        scrollButton.style.visibility = "hidden";
      }
    }, 100),
  );
}
