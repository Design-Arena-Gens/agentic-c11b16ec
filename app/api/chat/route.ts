import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    // Simple AI response logic
    const lastMessage = messages[messages.length - 1].content.toLowerCase()

    let response = ''

    if (lastMessage.includes('hello') || lastMessage.includes('hi') || lastMessage.includes('namaste')) {
      response = 'Hello! I am your AI assistant. How can I help you today?'
    } else if (lastMessage.includes('weather')) {
      response = 'I can help you check the weather. Please use the API Integration module to connect to a weather service.'
    } else if (lastMessage.includes('time')) {
      response = `The current time is ${new Date().toLocaleTimeString()}.`
    } else if (lastMessage.includes('date')) {
      response = `Today's date is ${new Date().toLocaleDateString()}.`
    } else if (lastMessage.includes('help')) {
      response = 'I can help you with voice recognition, text-to-speech, API integration, screen control, and voice commands. Just ask!'
    } else {
      response = `I understand you said: "${lastMessage}". I'm here to assist you with various tasks. Try using voice commands or exploring different modules!`
    }

    return NextResponse.json({ response })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
