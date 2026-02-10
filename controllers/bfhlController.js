// controllers/bfhlController.js
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// Setting up AI API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY|| AIzaSyA_2kUYD6MTqA_tn5-iz67lsPPS_oa4ngI
);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const OFFICIAL_EMAIL = "muskan1365.be23@chitkara.edu.in";

// Helper Functions
const getFibonacci = (n) => {
    if (n === 0) return [];
    if (n === 1) return [0];
    let sequence = [0, 1];
    while (sequence.length < n) {
        sequence.push(sequence[sequence.length - 1] + sequence[sequence.length - 2]);
    }
    return sequence;
};
// Function for Prime Number Check
const isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};

//Function for GCD
const getGCD = (a, b) => (b === 0 ? a : getGCD(b, a % b));

//Function for LCM 
const getLCM = (a, b) => {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / getGCD(a, b);
};

// Request Handler for Health
exports.getHealth = (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL
    });
};

// Request Handler for Health
exports.handleBfhl = async (req, res) => {
    try {
        const keys = Object.keys(req.body);
        const allowedKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
        const requestKey = keys.find(k => allowedKeys.includes(k));

        if (!requestKey || keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                message: "Invalid Request. Provide exactly one key."
            });
        }

        let resultData;
        const input = req.body[requestKey];

        switch (requestKey) {
            case 'fibonacci':
                if (!Number.isInteger(input) || input < 0) throw new Error("Input must be a non-negative integer.");
                resultData = getFibonacci(input);
                break;
            case 'prime':
                if (!Array.isArray(input)) throw new Error("Input must be an array.");
                resultData = input.filter(num => Number.isInteger(num) && isPrime(num));
                break;
            case 'lcm':
                if (!Array.isArray(input) || input.length < 2) throw new Error("Input must be array of 2+ ints.");
                resultData = input.reduce((acc, curr) => getLCM(acc, curr));
                break;
            case 'hcf':
                if (!Array.isArray(input) || input.length < 2) throw new Error("Input must be array of 2+ ints.");
                resultData = input.reduce((acc, curr) => getGCD(acc, curr));
                break;
            case 'AI':
                const result = await model.generateContent(`Answer in two single word: ${input}`);
                resultData = result.response.text().trim();
                break;
        }

        res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: resultData
        });

    } catch (error) {
        res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            message: error.message || "Server Error"
        });
    }
};