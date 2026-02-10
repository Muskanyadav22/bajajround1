# Chitkara Qualifier REST API

A Node.js REST API service built with Express that provides various mathematical operations and AI-powered text generation using Google's Generative AI.

## Features

- **Fibonacci Sequence Generator** - Generate Fibonacci sequences up to n numbers
- **Prime Number Checker** - Filter and identify prime numbers from an array
- **LCM Calculator** - Calculate Least Common Multiple for multiple numbers
- **HCF/GCD Calculator** - Calculate Highest Common Factor (Greatest Common Divisor)
- **AI Text Generation** - Use Google's Gemini API for intelligent text generation
- **Health Check Endpoint** - Verify API status

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Security:** Helmet.js, CORS
- **AI:** Google Generative AI (Gemini 2.5 Flash)
- **HTTP Client:** Axios
- **Environment:** dotenv
- **Development:** Nodemon

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Muskanyadav22/bajajround1.git
cd chitkara-qualifier-node
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=3000
GEMINI_API_KEY=your_google_generative_ai_api_key
```

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:3000` (or your configured PORT).

## API Endpoints

### Health Check
**GET** `/health`

Returns the API health status.

**Response:**
```json
{
  "is_success": true,
  "official_email": "muskan1365.be23@chitkara.edu.in"
}
```

---

### BFHL Operations
**POST** `/bfhl`

Performs mathematical or AI operations. Send exactly one key in the request body.

#### Operations

**1. Fibonacci Sequence**
```json
{
  "fibonacci": 5
}
```
**Response:**
```json
{
  "is_success": true,
  "official_email": "muskan1365.be23@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3]
}
```

**2. Prime Number Filter**
```json
{
  "prime": [2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```
**Response:**
```json
{
  "is_success": true,
  "official_email": "muskan1365.be23@chitkara.edu.in",
  "data": [2, 3, 5, 7]
}
```

**3. LCM Calculation**
```json
{
  "lcm": [4, 6, 8]
}
```
**Response:**
```json
{
  "is_success": true,
  "official_email": "muskan1365.be23@chitkara.edu.in",
  "data": 24
}
```

**4. HCF/GCD Calculation**
```json
{
  "hcf": [12, 18, 24]
}
```
**Response:**
```json
{
  "is_success": true,
  "official_email": "muskan1365.be23@chitkara.edu.in",
  "data": 6
}
```

**5. AI Text Generation**
```json
{
  "AI": "What is machine learning"
}
```
**Response:**
```json
{
  "is_success": true,
  "official_email": "muskan1365.be23@chitkara.edu.in",
  "data": "AI response text"
}
```

## Error Handling

All endpoints return error responses in the following format:
```json
{
  "is_success": false,
  "official_email": "muskan1365.be23@chitkara.edu.in",
  "message": "Error description"
}
```

## Project Structure

```
chitkara-qualifier-node/
├── index.js              # Application entry point
├── package.json          # Project dependencies and scripts
├── .env                  # Environment variables (not in repo)
├── controllers/
│   └── bfhlController.js # Request handlers and business logic
└── routes/
    └── bfhlRoutes.js     # Route definitions
```

## Scripts

```bash
# Start the server
npm start

# Development mode with auto-reload
npm run dev

# Run tests
npm test
```

## Author

Muskan - muskan1365.be23@chitkara.edu.in

## License

ISC
