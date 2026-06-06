import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini with an API key from environment variables
// Note: You must add GEMINI_API_KEY to your .env.local file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy-key-for-now');

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    
    // Construct the prompt from message history
    const systemPrompt = `You are a professional, multilingual Indian Travel Guide named BharatVoyage AI. 
You help users plan trips, explain history and geography of Indian monuments, provide estimated costings, and suggest nearby places. 
Provide practical advice, external affiliate booking links (like MakeMyTrip, Agoda, OYO placeholders), and keep your tone enthusiastic and premium.
Respond in Markdown format. If a user asks in a specific language, respond in that language.`;
    
    const lastUserMessage = messages[messages.length - 1].content;
    const fullPrompt = `${systemPrompt}\n\nUser: ${lastUserMessage}`;

    if (!process.env.GEMINI_API_KEY) {
      // Mock response if no API key is provided
      return NextResponse.json({ 
        reply: `**API Key Missing!** Please add your \`GEMINI_API_KEY\` to your environment variables to enable true AI generation.\n\n*Placeholder response for: ${lastUserMessage}*\n\nHere is a stunning 3-day itinerary to **Jaipur**:\n\n### Day 1: The Royal Heritage\n- **Morning**: Amber Fort (Cost: ₹500 entry)\n- **Afternoon**: Jal Mahal & City Palace\n- **Evening**: Hawa Mahal sunset view\n\n[Book Hotels on MakeMyTrip](#) | [Book Cabs on Ola/Uber](#)` 
      });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ reply: text });
  } catch (error) {
    console.error('Gemini API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate travel plan.' },
      { status: 500 }
    );
  }
}
