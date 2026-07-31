class Accordion {
  constructor(accordionElement) {
    this.header = accordionElement.querySelector('.accordion-header');
    this.panel = accordionElement.querySelector('.accordion-panel');
    this.header.addEventListener('click', () => this.toggle());
  }

  toggle() {
    const isExpanded = this.header.getAttribute('aria-expanded') === 'true';
    this.header.setAttribute('aria-expanded', String(!isExpanded));
    this.panel.style.display = isExpanded ? 'none' : 'block';
  }
}

module.exports = {Accordion};
