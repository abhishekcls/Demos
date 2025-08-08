const sum=require('./index');

test('adds 1 + 2 to equal 3', () => {
    let s = new sum();
    expect(s.sum(1, 2)).toBe(3);
  //expect(sum(1, 2)).toBe(3);
});