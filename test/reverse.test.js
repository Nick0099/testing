import reverseString from "../src/reverseString";

test('reverse:',() => {
    expect(reverseString('Hello')).toBe("olleH");
});
test('reverse:',() => {
    expect(reverseString('HELLO')).toBe("OLLEH");
});
test('reverse:',() => {
    expect(reverseString('hel')).toBe("leh");
});
test('reverse:',() => {
    expect(reverseString('HeLlO')).toBe("OlLeH");
});