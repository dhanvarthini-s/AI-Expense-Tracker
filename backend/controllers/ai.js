const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.getInsights = async (req, res) => {
    try {
        const { incomes, expenses } = req.body;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });

        const prompt = `
You are an expert financial advisor.

Analyze the user's financial transactions below.

Income Transactions:
${JSON.stringify(incomes)}

Expense Transactions:
${JSON.stringify(expenses)}

Provide the analysis in this exact format:

💰 Total Income:
<amount>

💸 Total Expenses:
<amount>

💵 Savings:
<amount>

📊 Highest Spending Category:
<category>

⭐ Budget Score:
<X>/10

📌 Financial Suggestions:
• Suggestion 1
• Suggestion 2
• Suggestion 3

Rules:
- Keep the response under 150 words.
- Use simple English.
- Use the emojis shown above.
- Do NOT use markdown symbols like *, **, or #.
- Be concise and practical.
`;

        const result = await model.generateContent(prompt);

        const response = result.response.text();

        res.status(200).json({
            insights: response
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Unable to generate AI insights."
        });
    }
};