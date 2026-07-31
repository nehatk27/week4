const { MobileNav } = require('./domMobileNav');

describe('MobileNav', () => {
  let hamburger;
  let drawer;
  beforeEach(() => {
    document.body.innerHTML = `
    <nav id="nav-container">
      <button id="hamburger">Menu</button>
      <div id="drawer">
        <a href="#" class="nav-link" id="link1">Home</a>
        <a href="#" class="nav-link" id="link2">About</a>
        <a href="#" class="nav-link" id="link3">Contact</a>
      </div>
    </nav>
`;

    const container = document.getElementById('nav-container');
    new MobileNav(container);
  });

  test('should open drawer and focus first link', () => {
    hamburger = document.getElementById('hamburger');
    drawer = document.getElementById('drawer');

    const link1 = document.getElementById('link1');
    const link3 = document.getElementById('link3');

    navLink = document.querySelector('.nav-link');
    hamburger.click();

    expect(drawer.classList.contains('open')).toBeTruthy();

    expect(document.activeElement).toBe(link1);

    const shiftTabEvent = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
    });
    link1.dispatchEvent(shiftTabEvent);

    expect(document.activeElement).toBe(link3);
  });
});
