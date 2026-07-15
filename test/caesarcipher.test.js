import caesarCipher from "../src/caesarCipher";

test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
});

test('preserves letter case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test('leaves punctuation and spaces unchanged', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});