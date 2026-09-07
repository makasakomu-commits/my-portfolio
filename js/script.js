// Portfolio interactions and animated reveal behavior.
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const revealItems = document.querySelectorAll('.reveal');
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalOverview = document.getElementById('modal-overview');
const modalRole = document.getElementById('modal-role');
const modalTech = document.getElementById('modal-tech');
const modalFeatures = document.getElementById('modal-features');
const modalChallenges = document.getElementById('modal-challenges');
const modalOutcome = document.getElementById('modal-outcome');
const modalImage = document.getElementById('modal-image');
const modalCloseButton = document.querySelector('.modal-close');
const projectData = {
  flamefeast: {
    title: 'FlameFeast Odoo ERP',
    category: 'ERP & Business Systems',
    image: 'images/projects/flamefeast.svg',
    overview:
      'A customized Odoo 19 ERP solution for a multi-branch fast-food business, designed to support branch-based operations and improve management of key restaurant processes.',
    role: 'I contributed to the development and customization work, including branch management logic, business process support and ERP-focused enhancements for operations.',
    technologies: ['Odoo 19', 'Python', 'PostgreSQL', 'XML', 'Git/GitHub'],
    features: [
      'Custom branch management functionality',
      'Branch-based access and organization',
      'POS integration with branches',
      'Restaurant order aging / ticket monitoring functionality',
    ],
    challenges:
      'The work focused on adapting a business system to the needs of multi-location operations, including branch-specific workflows and operational visibility.',
    outcome:
      'The solution provided a more structured way to manage restaurant operations across branches while supporting business process organization and operational oversight.',
  },
  'jachin-sacco': {
    title: 'Jachin SACCO Website',
    category: 'Web Development',
    image: 'images/projects/jachin-sacco.svg',
    overview:
      'A modernized website for Jachin SACCO focused on improving the presentation of services, member information and financial products.',
    role: 'I contributed to website improvements, including homepage redesign, content organization, improved navigation and presentation of key financial offerings.',
    technologies: ['WordPress', 'Elementor', 'HTML', 'CSS'],
    features: [
      'Homepage redesign',
      'Content organization',
      'Member benefits presentation',
      'Savings and loans sections',
      'Improved navigation and user experience',
    ],
    challenges:
      'The main focus was making the website clearer, more consistent and easier for visitors to navigate while presenting institutional information effectively.',
    outcome:
      'The project improved the site’s clarity, layout and presentation of services and member-related information.',
  },
  'waldorf-kakuma': {
    title: 'Waldorf Kakuma Project Website',
    category: 'WordPress & Content',
    image: 'images/projects/waldorf-kakuma.svg',
    overview:
      'A WordPress website project focused on improving the organization’s Get Involved page and presenting opportunities for volunteers, jobs, tenders and donations.',
    role: 'I supported website updates and content presentation improvements to make opportunity information easier to access and understand.',
    technologies: ['WordPress', 'Elementor', 'HTML', 'CSS'],
    features: [
      'Get Involved page improvements',
      'Volunteer information',
      'Job placements',
      'Tenders',
      'Donations',
      'Downloadable documents',
    ],
    challenges:
      'The project required organizing a wide range of opportunities and making the content more understandable for users looking to participate or contribute.',
    outcome:
      'The website became easier to navigate and more effective at presenting opportunities and resources to visitors.',
  },
  'koi-safaris': {
    title: 'KOI Safaris Website',
    category: 'Website Configuration & Design',
    image: 'images/projects/koi-safaris.svg',
    overview:
      'A WordPress website project involving configuration, design refinement and content-related improvements to strengthen the site’s presentation and usability.',
    role: 'I worked on the site configuration, visual improvements and content-oriented updates to improve the overall user experience.',
    technologies: ['WordPress', 'Elementor', 'HTML', 'CSS'],
    features: [
      'Website configuration',
      'Design improvements',
      'Content organization',
      'Layout refinement',
      'User experience enhancements',
    ],
    challenges:
      'The focus was on improving the website’s clarity and structure while blending design updates with content presentation.',
    outcome:
      'The site was improved in a way that made it more presentable, structured and user-friendly for visitors.',
  },
};

// Mobile navigation toggle
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Update active navigation item based on current section.
const sections = document.querySelectorAll('main section[id]');
const updateActiveLink = () => {
  let currentId = 'home';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('active', isActive);
  });
};

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealItems.forEach((item) => observer.observe(item));

// Project modal behavior
const openModal = (projectKey) => {
  const project = projectData[projectKey];
  if (!project) return;

  modalTitle.textContent = project.title;
  modalOverview.textContent = project.overview;
  modalRole.textContent = project.role;
  modalImage.src = project.image;
  modalImage.alt = `${project.title} preview`;
  modalChallenges.textContent = project.challenges;
  modalOutcome.textContent = project.outcome;
  document.getElementById('modal-category').textContent = project.category;

  modalTech.innerHTML = '';
  project.technologies.forEach((tech) => {
    const item = document.createElement('li');
    item.textContent = tech;
    modalTech.appendChild(item);
  });

  modalFeatures.innerHTML = '';
  project.features.forEach((feature) => {
    const item = document.createElement('li');
    item.textContent = feature;
    modalFeatures.appendChild(item);
  });

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

document.querySelectorAll('.project-button').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.project-card');
    const key = card?.dataset.project;
    openModal(key);
  });
});

modalCloseButton?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLElement && event.target.hasAttribute('data-close-modal')) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('is-open')) {
    closeModal();
  }
});

// Stamp the current year in the footer.
document.getElementById('year').textContent = new Date().getFullYear();

// Basic contact form interaction without backend configuration.
document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formNote = document.querySelector('.form-note');
  if (formNote) {
    formNote.textContent = 'Your message has been prepared locally for backend integration.';
  }
  event.currentTarget.reset();
});
