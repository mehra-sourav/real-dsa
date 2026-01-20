const getBinaryFromDecimal = (num) => {
    if (num === 0) return "0";

    let number = num;
    let result = "";

    while (number > 0) {
        result = number % 2 + result;
        number = Math.floor(number / 2)
    }

    return result;
}


const numbers = [
    { decimal: 0, binary: "0" },
    { decimal: 1, binary: "1" },
    { decimal: 2, binary: "10" },
    { decimal: 5, binary: "101" },
    { decimal: 9, binary: "1001" },
    { decimal: 13, binary: "1101" },
    { decimal: 18, binary: "10010" },
    { decimal: 23, binary: "10111" },
    { decimal: 34, binary: "100010" },
    { decimal: 58, binary: "111010" },
    { decimal: 75, binary: "1001011" },
    { decimal: 101, binary: "1100101" },
    { decimal: 123, binary: "1111011" },
    { decimal: 156, binary: "10011100" },
    { decimal: 199, binary: "11000111" },
    { decimal: 256, binary: "100000000" },
    { decimal: 511, binary: "111111111" },
    { decimal: 1024, binary: "10000000000" }
];


numbers.forEach(num => {
    const { decimal: number, binary } = num
    const binaryRepresentation = getBinaryFromDecimal(number)
    console.log(`Binary of ${number} ==> ${binaryRepresentation} | Real answer: ${binary} | Match: ${binaryRepresentation === binary}`)
});
