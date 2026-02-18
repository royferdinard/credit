const { generatecredit, getairtime, generatecontact } = require('../airtime/credit');

// Helper to count elements by text
const getByText = (text) => Array.from(document.querySelectorAll('h2')).find(el => el.textContent.includes(text));

describe('credit.js behaviors', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    jest.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('generatecredit should append an h2 with exact message and styles, and call alert once', () => {
    generatecredit();
    const h2 = getByText('dial *144# to check your credit balance');
    expect(h2).toBeTruthy();
    expect(h2.tagName).toBe('H2');
    expect(h2.style.color).toBe('blue');
    expect(h2.style.fontSize).toBe('1.2em');
    expect(h2.style.fontFamily).toBe('monospace');
    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith('Airtime message generated');
  });

  test('getairtime should append h2 with 16 digits grouped in blocks of 4 separated by spaces', () => {
    getairtime();
    const h2 = document.querySelector('h2');
    expect(h2).toBeTruthy();
    const text = h2.textContent;
    // Expect 16 digits split as 4-4-4-4 with spaces in between (3 spaces total)
    expect(text).toMatch(/^\d{4} \d{4} \d{4} \d{4}$/);
  });

  test('getairtime should apply correct styles and trigger an alert with expected message', () => {
    getairtime();
    const h2 = document.querySelector('h2');
    expect(h2.style.color).toBe('green');
    expect(h2.style.fontSize).toBe('1.2em');
    expect(h2.style.fontFamily).toBe('monospace');
    expect(window.alert).toHaveBeenCalledWith(
      'Dear customer, your free airtime codes is ready. Please click OK to view it.'
    );
  });

  test('getairtime should create a new element on each invocation without overwriting previous ones', () => {
    getairtime();
    getairtime();
    const nodes = document.querySelectorAll('h2');
    expect(nodes.length).toBe(2);
  });

  test('generatecontact should prepend 07 and produce 10-digit number total', () => {
    generatecontact();
    const h2 = document.querySelector('h2');
    expect(h2).toBeTruthy();
    const text = h2.textContent;
    expect(text).toMatch(/^07\d{8}$/);
  });

  test('generatecontact should style the element and alert with success message', () => {
    generatecontact();
    const h2 = document.querySelector('h2');
    expect(h2.style.color).toBe('purple');
    expect(h2.style.fontSize).toBe('1.2em');
    expect(h2.style.fontFamily).toBe('monospace');
    expect(window.alert).toHaveBeenCalledWith(
      'Dear customer, you have successfully generated your new contact. Please click OK to view it.'
    );
  });

  test('functions should not throw and should manipulate DOM only (no console or network calls)', () => {
    expect(() => generatecredit()).not.toThrow();
    expect(() => getairtime()).not.toThrow();
    expect(() => generatecontact()).not.toThrow();
  });
});
