const { Accordion } = require('./domAccordion');

describe('Accordion', () => {
  let accordionElement;
  let accordionHeader;
  let accordionPanel;

  beforeEach(() => {
    document.body.innerHTML = `
    <div id="accordion-container">
      <button class="accordion-header" aria-expanded="false">Toggle Me</button>
      <div class="accordion-panel" style="display: none;">Secret Panel Data</div>
    </div>
    `;

    accordionElement = document.getElementById('accordion-container');
   new Accordion(accordionElement);
  });

  test('should toggle accessibility markers and visibility on consecutive click events', () => {
    header = document.querySelector('.accordion-header');
    panel = document.querySelector('.accordion-panel');

    header.click();
    expect(header.getAttribute('aria-expanded')).toBe('true');
    expect(panel.style.display).toBe('block');

    header.click();
    expect(header.getAttribute('aria-expanded')).toBe('false');
    expect(panel.style.display).toBe('none');
  });
});
