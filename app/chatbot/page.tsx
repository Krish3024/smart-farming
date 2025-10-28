// "use client"

// import type React from "react"
// import { useState, useRef, useEffect } from "react"
// import dynamic from "next/dynamic"
// import { Navbar } from "@/components/navbar"
// import { Card } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Send, Loader2 } from "lucide-react"

// // -------------------------
// // Message Interface
// // -------------------------
// interface Message {
//   id: string
//   text: string
//   sender: "user" | "assistant"
//   timestamp: Date
// }

// const API_BASE_URL = "/api"

// // -------------------------
// // Safe Client-only Time Renderer
// // -------------------------
// function MessageTime({ timestamp }: { timestamp: Date }) {
//   const [formattedTime, setFormattedTime] = useState("")

//   useEffect(() => {
//     // run only on client
//     setFormattedTime(
//       timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
//     )
//   }, [timestamp])

//   return <p className="text-xs opacity-70 mt-1">{formattedTime}</p>
// }

// // -------------------------
// // Main Chatbot Component
// // -------------------------
// function Chatbot() {
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: "1",
//       text: "Hello! I'm your plant care assistant. Ask me anything about plant care, watering, lighting, or any other plant-related questions!",
//       sender: "assistant",
//       timestamp: new Date(),
//     },
//   ])

//   const [input, setInput] = useState("")
//   const [loading, setLoading] = useState(false)
//   const messagesEndRef = useRef<HTMLDivElement>(null)

//   // Scroll to bottom when new message added
//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
//   }

//   useEffect(() => {
//     scrollToBottom()
//   }, [messages])

//   // -------------------------
//   // Send Message Handler
//   // -------------------------
//   const handleSendMessage = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!input.trim()) return

//     const userMessage: Message = {
//       id: Date.now().toString(),
//       text: input,
//       sender: "user",
//       timestamp: new Date(),
//     }

//     setMessages((prev) => [...prev, userMessage])
//     setInput("")
//     setLoading(true)

//     try {
//       const response = await fetch(`${API_BASE_URL}/chat`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message: input }),
//       })

//       if (!response.ok) throw new Error("Failed to get chatbot response")

//       const data = await response.json()

//       const assistantMessage: Message = {
//         id: (Date.now() + 1).toString(),
//         text: data.response || "I couldn't process your question. Please try again.",
//         sender: "assistant",
//         timestamp: new Date(),
//       }

//       setMessages((prev) => [...prev, assistantMessage])
//     } catch (err) {
//       console.error(err)
//       const errorMessage: Message = {
//         id: (Date.now() + 1).toString(),
//         text: "Sorry, I couldn't connect to the backend. Please try again later.",
//         sender: "assistant",
//         timestamp: new Date(),
//       }
//       setMessages((prev) => [...prev, errorMessage])
//     } finally {
//       setLoading(false)
//     }
//   }

//   // -------------------------
//   // Render UI
//   // -------------------------
//   return (
//     <>
//       <Navbar />
//       <main className="min-h-screen bg-background">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 h-screen flex flex-col">
//           {/* Header */}
//           <div className="mb-6">
//             <h1 className="text-4xl font-bold mb-2">Plant Care Assistant</h1>
//             <p className="text-muted-foreground">
//               Ask me anything about plant care and get expert advice
//             </p>
//           </div>

//           {/* Chat Container */}
//           <Card className="flex-1 flex flex-col overflow-hidden">
//             {/* Messages */}
//             <div className="flex-1 overflow-y-auto p-6 space-y-4">
//               {messages.map((message) => (
//                 <div
//                   key={message.id}
//                   className={`flex ${
//                     message.sender === "user" ? "justify-end" : "justify-start"
//                   }`}
//                 >
//                   <div
//                     className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
//                       message.sender === "user"
//                         ? "bg-green-600 text-white rounded-br-none"
//                         : "bg-muted text-foreground rounded-bl-none"
//                     }`}
//                   >
//                     <p className="text-sm">{message.text}</p>
//                     <MessageTime timestamp={message.timestamp} />
//                   </div>
//                 </div>
//               ))}

//               {loading && (
//                 <div className="flex justify-start">
//                   <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
//                     <Loader2 className="w-4 h-4 animate-spin" />
//                   </div>
//                 </div>
//               )}
//               <div ref={messagesEndRef} />
//             </div>

//             {/* Input */}
//             <div className="border-t border-border p-4">
//               <form onSubmit={handleSendMessage} className="flex gap-2">
//                 <Input
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   placeholder="Ask a question about plant care..."
//                   disabled={loading}
//                   className="flex-1"
//                 />
//                 <Button
//                   type="submit"
//                   disabled={loading || !input.trim()}
//                   className="bg-green-600 hover:bg-green-700 text-white"
//                 >
//                   <Send className="w-4 h-4" />
//                 </Button>
//               </form>
//             </div>
//           </Card>
//         </div>
//       </main>
//     </>
//   )
// }

// // ✅ Ensure it only renders on client (no SSR)
// export default dynamic(() => Promise.resolve(Chatbot), { ssr: false })

// "use client"

// import type React from "react"

// import { useState, useRef, useEffect } from "react"
// import { Navbar } from "@/components/navbar"
// import { Card } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Send, Loader2 } from "lucide-react"

// interface Message {
//   id: string
//   text: string
//   sender: "user" | "assistant"
//   timestamp: string
// }

// const API_BASE_URL = "/api"

// function MessageTimestamp({ timestamp }: { timestamp: string }) {
//   const [formattedTime, setFormattedTime] = useState<string>("")

//   useEffect(() => {
//     const date = new Date(timestamp)
//     setFormattedTime(date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
//   }, [timestamp])

//   return <p className="text-xs opacity-70 mt-1">{formattedTime}</p>
// }

// export default function Chatbot() {
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: "1",
//       text: "Hello! I'm your plant care assistant. Ask me anything about plant care, watering, lighting, or any other plant-related questions!",
//       sender: "assistant",
//       timestamp: new Date().toISOString(),
//     },
//   ])
//   const [input, setInput] = useState("")
//   const [loading, setLoading] = useState(false)
//   const messagesEndRef = useRef<HTMLDivElement>(null)

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
//   }

//   useEffect(() => {
//     scrollToBottom()
//   }, [messages])

//   const handleSendMessage = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!input.trim()) return

//     // Add user message
//     const userMessage: Message = {
//       id: Date.now().toString(),
//       text: input,
//       sender: "user",
//       timestamp: new Date().toISOString(),
//     }
//     setMessages((prev) => [...prev, userMessage])
//     setInput("")
//     setLoading(true)

//     try {
//       const response = await fetch(`${API_BASE_URL}/chat`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           message: input,
//         }),
//       })

//       if (!response.ok) {
//         throw new Error("Failed to get response from chatbot")
//       }

//       const data = await response.json()
//       const assistantMessage: Message = {
//         id: (Date.now() + 1).toString(),
//         text: data.response || "I couldn't process your question. Please try again.",
//         sender: "assistant",
//         timestamp: new Date().toISOString(),
//       }
//       setMessages((prev) => [...prev, assistantMessage])
//     } catch (error) {
//       console.error("Failed to get response:", error)
//       const errorMessage: Message = {
//         id: (Date.now() + 1).toString(),
//         text: "Sorry, I couldn't connect to the chatbot. Please try again later.",
//         sender: "assistant",
//         timestamp: new Date().toISOString(),
//       }
//       setMessages((prev) => [...prev, errorMessage])
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <>
//       <Navbar />
//       <main className="min-h-screen bg-background">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 h-screen flex flex-col">
//           {/* Header */}
//           <div className="mb-6">
//             <h1 className="text-4xl font-bold mb-2">Plant Care Assistant</h1>
//             <p className="text-muted-foreground">Ask me anything about plant care and get expert advice</p>
//           </div>

//           {/* Chat Container */}
//           <Card className="flex-1 flex flex-col overflow-hidden">
//             {/* Messages */}
//             <div className="flex-1 overflow-y-auto p-6 space-y-4">
//               {messages.map((message) => (
//                 <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
//                   <div
//                     className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
//                       message.sender === "user"
//                         ? "bg-green-600 text-white rounded-br-none"
//                         : "bg-muted text-foreground rounded-bl-none"
//                     }`}
//                   >
//                     <p className="text-sm">{message.text}</p>
//                     <MessageTimestamp timestamp={message.timestamp} />
//                   </div>
//                 </div>
//               ))}
//               {loading && (
//                 <div className="flex justify-start">
//                   <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
//                     <Loader2 className="w-4 h-4 animate-spin" />
//                   </div>
//                 </div>
//               )}
//               <div ref={messagesEndRef} />
//             </div>

//             {/* Input */}
//             <div className="border-t border-border p-4">
//               <form onSubmit={handleSendMessage} className="flex gap-2">
//                 <Input
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   placeholder="Ask a question about plant care..."
//                   disabled={loading}
//                   className="flex-1"
//                 />
//                 <Button
//                   type="submit"
//                   disabled={loading || !input.trim()}
//                   className="bg-green-600 hover:bg-green-700 text-white"
//                 >
//                   <Send className="w-4 h-4" />
//                 </Button>
//               </form>
//             </div>
//           </Card>
//         </div>
//       </main>
//     </>
//   )
// }


"use client"

import React, { useState, useRef, useEffect } from "react"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Loader2 } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "assistant"
  timestamp: string
}

// ✅ Initialize Gemini using API key from .env
const GEMINI_API_KEY="AIzaSyB44IsdGHbshGhUDYRVEsrKK7nOiLZ3-Aw"
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" })

function MessageTimestamp({ timestamp }: { timestamp: string }) {
  const [formattedTime, setFormattedTime] = useState<string>("")
  if (!GEMINI_API_KEY) {
  throw new Error("Gemini API key not found. Please set GEMINI_API_KEY in .env.local");
}

  useEffect(() => {
    const date = new Date(timestamp)
    setFormattedTime(date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
  }, [timestamp])

  return <p className="text-xs opacity-70 mt-1">{formattedTime}</p>
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your plant care assistant 🌱. Ask me anything about watering, lighting, or plant health!",
      sender: "assistant",
      timestamp: new Date().toISOString(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
       const prompt = `
      You are a Smart Farming AI Assistant.
      - Only answer questions related to agriculture, farming, soil, irrigation, weather for crops, fertilizers, or plant care.
      - If the user asks something unrelated (like history, sports, technology, etc.), politely respond: "I’m sorry, I can only answer questions related to farming and agriculture."
      - Keep responses short, simple, and in a single paragraph (2-3 lines maximum).
      - Avoid markdown or headings.
      User question: ${input}
      `;

      const result = await model.generateContent(prompt);
      const responseText = result.response.text();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText || "I’m sorry, I couldn’t find relevant agricultural information.",
        sender: "assistant",
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Gemini API error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, something went wrong connecting to the AI service. 🌧️",
        sender: "assistant",
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 h-screen flex flex-col">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-2">Plant Care Assistant</h1>
            <p className="text-muted-foreground">Ask me anything about plant care 🌿</p>
          </div>

          {/* Chat Container */}
          <Card className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === "user"
                        ? "bg-green-600 text-white rounded-br-none"
                        : "bg-muted text-foreground rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <MessageTimestamp timestamp={message.timestamp} />
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-border p-4">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about watering, sunlight, or soil..."
                  disabled={loading}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </Card>
        </div>
      </main>
    </>
  )
}
