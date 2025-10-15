/* ===== Menu Toggle for Mobile ===== */
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('header nav ul');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

/* ===== Smooth Scroll for Anchor Links ===== */
const links = document.querySelectorAll('header nav ul li a');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      const headerOffset = 70; // height of fixed header
      const elementPosition = targetSection.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Close menu on mobile after click
      if (navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
      }
    }
  });
});

/* ===== Active Link on Scroll ===== */
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY || window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80; // header offset
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === sectionId) {
          link.classList.add('active');
        }
      });
    }
  });
});

/* ===== Optional: Scroll to Top Button (if needed) ===== */
const scrollTopBtn = document.createElement('div');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.id = 'scroll-top';
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 25px;
  right: 25px;
  background-color: #FF6B6B;
  color: #0D1B2A;
  padding: 10px 15px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  display: none;
  z-index: 1000;
  transition: background-color 0.3s;
`;
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.style.display = 'block';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

/* ===== Auto Scroll Testimonials ===== */
const testimonialGrid = document.querySelector('.testimonial-grid');

let scrollAmount = 0;
const scrollStep = 320; // Width of each testimonial + gap
const scrollInterval = 2000; // 2 seconds

function autoScrollTestimonials() {
  if (!testimonialGrid) return;

  scrollAmount += scrollStep;
  if (scrollAmount > testimonialGrid.scrollWidth - testimonialGrid.clientWidth) {
    scrollAmount = 0; // reset to start
  }

  testimonialGrid.scrollTo({
    left: scrollAmount,
    behavior: 'smooth'
  });
}

// Start auto scroll
setInterval(autoScrollTestimonials, scrollInterval);
