import calculator from "../src/calculator";

test('calculate:', () =>{
    expect(calculator(1,2,'add')).toBe(3);
});
test('calculate:', () => {
    expect(calculator(3,2,'sub')).toBe(1);
});
test('calculate:', () => {
    expect(calculator(4,2,'div')).toBe(2);
});
test('calculate:', () => {
    expect(calculator(3,2,'mul')).toBe(6);
});