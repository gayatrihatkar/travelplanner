const express = require("express");
const router = express.Router();

router.post("/generate-itinerary", async (req, res) => {
  try {
    const { destination, startDate, endDate, budget, travelStyle } = req.body;

    const prompt = `
Create a detailed travel itinerary.

Destination: ${destination}
Dates: ${startDate} to ${endDate}
Budget: ${budget}
Style: ${travelStyle}

Give a day-wise plan with places, food, and tips.
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo", // you can change model
        messages: [
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();

    const plan = data.choices?.[0]?.message?.content || "AI failed";

    res.json({ itinerary: plan });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "AI error" });
  }
});

module.exports = router;