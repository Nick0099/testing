import calculator from "../src/calculator";

test('calculate:', () =>{
    expect(calculator.add(1,2)).toBe(3);
});
test('calculate:', () => {
    expect(calculator.subtract(3,2)).toBe(1);
});
test('calculate:', () => {
    expect(calculator.divide(4,2)).toBe(2);
});
test('calculate:', () => {
    expect(calculator.multiply(3,2)).toBe(6);
});