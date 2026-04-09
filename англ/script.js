const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const revealItems = document.querySelectorAll('.reveal');
const yearElement = document.getElementById('current-year');
const siteHeader = document.querySelector('.site-header');

if (yearElement) {
	yearElement.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
	menuToggle.addEventListener('click', () => {
		const isOpen = siteNav.classList.toggle('is-open');
		menuToggle.setAttribute('aria-expanded', String(isOpen));
	});

	navLinks.forEach((link) => {
		link.addEventListener('click', () => {
			siteNav.classList.remove('is-open');
			menuToggle.setAttribute('aria-expanded', 'false');
		});
	});
}

const setActiveLink = (id) => {
	navLinks.forEach((link) => {
		const linkTarget = link.getAttribute('href');
		link.classList.toggle('active', linkTarget === `#${id}`);
	});
};

if ('IntersectionObserver' in window) {
	const sectionObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setActiveLink(entry.target.id);
				}
			});
		},
		{
			threshold: 0.45,
			rootMargin: '-10% 0px -30% 0px'
		}
	);

	sections.forEach((section) => {
		sectionObserver.observe(section);
	});

	const revealObserver = new IntersectionObserver(
		(entries, observer) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{
			threshold: 0.15
		}
	);

	revealItems.forEach((item) => {
		revealObserver.observe(item);
	});
} else {
	revealItems.forEach((item) => {
		item.classList.add('is-visible');
	});
}

window.addEventListener(
	'scroll',
	() => {
		if (siteHeader) {
			siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
		}
	},
	{ passive: true }
);
