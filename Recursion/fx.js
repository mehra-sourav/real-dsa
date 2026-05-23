// Question: Given a value of x, find f(x) recursively. Formula: f(x) = (2x)^3 + f(x-1) + f(x-3) . (When x < 10, f(x) = 1)

const readline = require("readline");

/** Interactive CLI interface */
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const memo = {}

const calculateF = (x) => {
    if (x < 10) return 1;
    if (x in memo) return memo[x];

    memo[x] = Math.pow(2 * x, 3) + calculateF(x - 1) + calculateF(x - 3);

    return memo[x];
}

const main = () => {
    rl.question("Enter the value value of x: ", async (input) => {
        const parsedInput = parseInt(input.trim());

        if (isNaN(parsedInput)) {
            console.log("Please enter a valid number!!");
            rl.close();
            return;
        }


        const result = calculateF(parsedInput);

        console.log("Result:", result);
        rl.close();
    });
};

// Start the application
main();