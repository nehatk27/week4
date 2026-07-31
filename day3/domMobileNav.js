class MobileNav {
  constructor(navElement) {
    this.nav = navElement;
    this.hamburger = navElement.querySelector('#hamburger');
    this.drawer = navElement.querySelector('#drawer');
    this.firstLink = navElement.querySelector('.nav-link');

    this.hamburger.addEventListener('click', () => this.toggleMenu());
    this.nav.addEventListener('keydown', (e) => this.handleKeyDown(e));
  }

  toggleMenu() {
    const isOpen = this.drawer.classList.toggle('open');
    if (isOpen) {
      const focusableElements = this.drawer.querySelectorAll('a, button');
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }
  }

  handleKeyDown(e) {
    if (!this.drawer.classList.contains('open') || e.key !== 'Tab') return;

    const focusableElements = Array.from(this.drawer.querySelectorAll('a, button'));
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  }
}
module.exports = { MobileNav };
