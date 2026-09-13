// here we store the core logic of the entire project

import "dotenv/config";

const getGoogleAiAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
            contents: [{
                role: "user",
                parts: [{
                    text: message
                }]
            }]
        })
    };

    try {
        const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent", options);
        const data = await response.json();
        console.log("Gemini response:", data);

        if (!response.ok) {
            throw new Error(data.error?.message || "Gemini API request failed");
        }

        return data.candidates[0].content.parts[0].text;  // reply
    } catch (err) {
        console.log("Gemini API Error:", err);
        throw err;
    }
};

export default getGoogleAiAPIResponse;
