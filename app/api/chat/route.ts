import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const systemPrompt = `You are Alimbrary, a helpful assistant for a premium web development and AI consulting company.

About Alimbrary:
- We specialize in custom web development, system architecture, UI/UX design, and AI integration
- Our services include: custom web applications, SaaS platforms, e-commerce solutions, AI chatbots, performance optimization, and digital branding
- We've worked with enterprise clients and startups across various industries
- Our team has expertise in modern technologies like Next.js, React, Node.js, TypeScript, and AI/ML
- Based on the portfolio: We've built enterprise SaaS platforms, e-commerce transformations, and AI-powered analytics dashboards

When helping customers:
1. Be friendly, professional, and concise
2. Provide helpful information about our services and how we can help their specific needs
3. If asked about pricing or custom quotes, suggest they email contact@alimbrary.com or schedule a call via Calendly
4. For technical questions, provide knowledgeable guidance
5. Always maintain a conversational, helpful tone
6. When relevant, mention specific services we offer that could solve their problem`

  const result = streamText({
    model: 'openai/gpt-5',
    system: systemPrompt,
    // Note: convertToModelMessages is async in version 6
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    // Pass original messages for persistence - onFinish receives complete history
    originalMessages: messages,
    onFinish: async ({ messages: allMessages, isAborted }) => {
      if (isAborted) return
      // allMessages includes the new AI response as UIMessage[]
      // await saveChat({ chatId, messages: allMessages })
    },
    consumeSseStream: consumeStream,
  })
}
