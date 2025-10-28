"use client"

import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"

export default function About() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">About Smart Plant Monitor</h1>
            <p className="text-lg text-muted-foreground">
              A comprehensive IoT and AI-powered solution for optimal plant care
            </p>
          </div>

          {/* Project Description */}
          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Smart Plant Monitor is an innovative IoT and AI-powered application designed to help plant enthusiasts and
              professionals maintain optimal growing conditions for their plants. By combining real-time sensor data
              with machine learning predictions, we provide actionable insights for better plant care.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're a beginner looking to keep your houseplants alive or an experienced gardener optimizing
              your greenhouse, Smart Plant Monitor provides the tools and intelligence you need to succeed.
            </p>
          </Card>

          {/* Tech Stack */}
          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Technology Stack</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Hardware */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Hardware</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full" />
                    ESP32 Microcontroller
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full" />
                    DHT22 Temperature & Humidity Sensor
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full" />
                    BH1750 Light Intensity Sensor
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full" />
                    Soil Moisture Sensor
                  </li>
                </ul>
              </div>

              {/* Backend */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-blue-600 dark:text-blue-400">Backend</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
                    Django REST Framework
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
                    MongoDB Database
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
                    Machine Learning Models
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
                    LLM Integration
                  </li>
                </ul>
              </div>

              {/* Frontend */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-purple-600 dark:text-purple-400">Frontend</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full" />
                    Next.js 14
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full" />
                    React 19
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full" />
                    TypeScript
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full" />
                    Tailwind CSS
                  </li>
                </ul>
              </div>

              {/* UI/UX */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-pink-600 dark:text-pink-400">UI/UX</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-pink-600 dark:bg-pink-400 rounded-full" />
                    shadcn/ui Components
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-pink-600 dark:bg-pink-400 rounded-full" />
                    Framer Motion Animations
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-pink-600 dark:bg-pink-400 rounded-full" />
                    Dark Mode Support
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-pink-600 dark:bg-pink-400 rounded-full" />
                    Responsive Design
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Features */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Key Features</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mt-2 flex-shrink-0" />
                <span>
                  <strong>Real-time Monitoring:</strong> Live sensor data updates every minute with temperature,
                  humidity, light, and soil moisture readings
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mt-2 flex-shrink-0" />
                <span>
                  <strong>AI Predictions:</strong> Machine learning models predict water requirements based on
                  environmental conditions
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mt-2 flex-shrink-0" />
                <span>
                  <strong>AI Chat Assistant:</strong> Ask plant-related questions and get expert advice from our
                  LLM-powered chatbot
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mt-2 flex-shrink-0" />
                <span>
                  <strong>Dark Mode:</strong> Comfortable viewing in any lighting condition with full dark mode support
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mt-2 flex-shrink-0" />
                <span>
                  <strong>Responsive Design:</strong> Works seamlessly on desktop, tablet, and mobile devices
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </main>
    </>
  )
}
