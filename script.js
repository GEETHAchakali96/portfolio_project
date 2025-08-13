

// Show alert when 'Explore My Work' is clicked
function showPortfolioAlert() {
  alert("Geetha's portfolio work will be displayed here soon!");
}

// Smooth scroll to contact section
function scrollToContact() {
  const contactSection = document.getElementById('contact');
  contactSection.scrollIntoView({ behavior: 'smooth' });
}

// Attach events after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const exploreBtn = document.querySelector('.cta button:nth-child(1)');
  const contactBtn = document.querySelector('.cta button:nth-child(2)');

  if (exploreBtn) exploreBtn.addEventListener('click', showPortfolioAlert);
  if (contactBtn) contactBtn.addEventListener('click', scrollToContact);
});

  