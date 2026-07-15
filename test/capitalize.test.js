import capitalize from "../src/capitalize";

test('capitalizes the first letter of a word', () => {
    expect(capitalize("hello")).toBe("Hello");
});
test('capitalizes the first letter of a word', () => {
    expect(capitalize("h")).toBe("H");
});
test('capitalizes the first letter of a word', () => {
    expect(capitalize("Hello")).toBe("Hello");
});
test('capitalizes the first letter of a word', () => {
    expect(capitalize("HELLO")).toBe("HELLO");
});

