const Calc = require('./calc');

beforeAll(() => {
    console.log('before all test');
});
afterAll(() => {
    console.log('after all test');
});
beforeEach(() => {
    console.log('before each test');
});

afterEach(() => {
    console.log('after each test');
});

test('adds 1 + 2 to equal 3', () => {
    const calc = new Calc();
    expect(calc.add(1, 2)).toBe(3);
});
test('subtracts 5 - 2 to equal 3', () => {
    const calc = new Calc();
    expect(calc.subtract(5, 2)).toBe(3);
});