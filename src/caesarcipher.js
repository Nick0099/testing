function shiftChar(char, shift) {
    const code = char.charCodeAt(0);

    if (code >= 97 && code <= 122) {
        const position = code - 97;
        const newPosition = (position + shift) % 26;
        // handle negative shifts wrapping correctly too
        const wrapped = ((newPosition % 26) + 26) % 26;
        return String.fromCharCode(wrapped + 97);
    }

    if (code >= 65 && code <= 90) {
        const position = code - 65;
        const newPosition = (position + shift) % 26;
        const wrapped = ((newPosition % 26) + 26) % 26;
        return String.fromCharCode(wrapped + 65);
    }

    return char;
}

function caesarCipher(str, shift) {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        result += shiftChar(str[i], shift);
    }
    return result;
}

export default caesarCipher;