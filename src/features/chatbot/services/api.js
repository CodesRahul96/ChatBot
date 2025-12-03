import { faqData, defaultAnswer } from '../data/faqData';

// We simulate a delay so it feels like a real bot thinking
export const fetchChatResponse = async (chatHistory) => {
  
  // 1. Get the last message the user sent
  const lastUserMessage = chatHistory[chatHistory.length - 1].content.toLowerCase();

  // 2. Search for a matching keyword
  const match = faqData.find(item => 
    item.keywords.some(keyword => lastUserMessage.includes(keyword))
  );

  // 3. Simulate "Thinking" time (500ms)
  await new Promise(resolve => setTimeout(resolve, 500));

  // 4. Return the answer or the fallback
  return match ? match.answer : defaultAnswer;
};