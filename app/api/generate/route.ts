import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey === 'placeholder-key' || apiKey === 'your_openai_api_key') {
      // Return a simulated response for demonstration purposes if no real key is configured
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
      return NextResponse.json({ 
        strategy: `🎯 **Predicted CTR: 15.8%**

Here is your viral strategy (Admin Demo Mode):
1. **Hook:** "I found a loophole in ${prompt.substring(0, 20)}..."
2. **Body:** A high-retention breakdown using visual comparisons.
3. **Thumbnail Idea:** Split screen showing the "wrong way" vs the "secret way" in dark mode.

*(Note: Provide a real OpenAI API key in .env.local to generate real strategies)*`
      }, { status: 200 });
    }

    // Initialize OpenAI client
    const openai = new OpenAI({ apiKey });

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an elite, Silicon Valley SaaS growth marketer and content strategist. Your goal is to analyze the user\'s business topic or video concept and output a highly actionable, viral marketing strategy and content outline. Always include a "Predicted CTR" based on industry benchmarks. Format your response cleanly using markdown, bullet points, and strong hooks.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    const strategy = completion.choices[0]?.message?.content || 'No strategy generated.';

    return NextResponse.json({ strategy }, { status: 200 });

  } catch (error: any) {
    console.error('OpenAI Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate strategy' },
      { status: 500 }
    );
  }
}
