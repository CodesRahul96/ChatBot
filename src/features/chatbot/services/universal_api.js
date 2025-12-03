const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const fetchChatResponse = async (chatHistory) => {
  if (!API_KEY) {
    throw new Error("API Key is missing! Check your .env file.");
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-5-nano", // or "gpt-4" if you have access
        messages: [
          // System prompt defines the bot's personality
          { role: "system", content: "You are a helpful customer support assistant for my website." },
          ...chatHistory
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "API Error");
    }

    const data = await response.json();
    return data.choices[0].message.content;

  } catch (error) {
    console.error("API Call Failed:", error);
    throw error;
  }
};
