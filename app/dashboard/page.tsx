// "use client"

// import { useState, useEffect } from "react"
// import { Navbar } from "@/components/navbar"
// import { Card } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Droplets, Thermometer, Sun, Leaf, Loader2, AlertCircle } from "lucide-react"

// interface SensorData {
//   temperature: number
//   humidity: number
//   light_intensity: number
//   soil_moisture: string
// }

// interface PredictionResponse {
//   prediction: string
//   confidence: number
// }

// const PLANTS = ["Aloe Vera", "Money Plant", "Rose"]
// const API_BASE_URL = "https://iot-backend-qawt.onrender.com"

// export default function Dashboard() {
//   const [plantName, setPlantName] = useState("Aloe Vera")
//   const [sensorData, setSensorData] = useState<SensorData | null>(null)
//   const [prediction, setPrediction] = useState<PredictionResponse | null>(null)
//   const [loading, setLoading] = useState(false)
//   const [predicting, setPredicting] = useState(false)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const fetchSensorData = async () => {
//       setLoading(true)
//       setError(null)
//       try {
//         // First check health
//         const healthResponse = await fetch(`${API_BASE_URL}/`)
//         if (!healthResponse.ok) {
//           throw new Error("Backend is not available")
//         }

//         // Fetch readings from backend
//         const response = await fetch(`${API_BASE_URL}/get_readings`)
//         if (!response.ok) {
//           throw new Error("Failed to fetch sensor data")
//         }

//         const data = await response.json()

//         // Extract latest reading or use default values
//         if (data && Array.isArray(data) && data.length > 0) {
//           const latestReading = data[data.length - 1]
//           setSensorData({
//             temperature: latestReading.temperature || 22,
//             humidity: latestReading.humidity || 65,
//             light_intensity: latestReading.light_intensity || 700,
//             soil_moisture: latestReading.soil_moisture || "Moist",
//           })
//         } else {
//           setSensorData({
//             temperature: 22,
//             humidity: 65,
//             light_intensity: 700,
//             soil_moisture: "Moist",
//           })
//         }
//       } catch (err) {
//         console.error("Failed to fetch sensor data:", err)
//         setError("Unable to connect to backend. Please check your connection.")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchSensorData()
//     const interval = setInterval(fetchSensorData, 60000) // Update every minute
//     return () => clearInterval(interval)
//   }, [])

//   const handlePredict = async () => {
//     setPredicting(true)
//     setError(null)
//     try {
//       const response = await fetch(`${API_BASE_URL}/predict`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           plant_name: plantName,
//           temperature: sensorData?.temperature || 22,
//           humidity: sensorData?.humidity || 65,
//           light_intensity: sensorData?.light_intensity || 700,
//           soil_moisture: sensorData?.soil_moisture || "Moist",
//         }),
//       })

//       if (!response.ok) {
//         throw new Error("Failed to get prediction")
//       }

//       const data: PredictionResponse = await response.json()
//       setPrediction(data)
//     } catch (err) {
//       console.error("Failed to get prediction:", err)
//       setError("Unable to get prediction. Please try again.")
//     } finally {
//       setPredicting(false)
//     }
//   }

//   return (
//     <>
//       <Navbar />
//       <main className="min-h-screen bg-background">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           {/* Header */}
//           <div className="mb-12">
//             <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
//             <p className="text-muted-foreground">Monitor your plant's real-time environmental data</p>
//           </div>

//           <Card className="p-6 mb-8">
//             <label className="block text-sm font-medium mb-3">Select Plant</label>
//             <Select value={plantName} onValueChange={setPlantName}>
//               <SelectTrigger className="w-full md:w-64">
//                 <SelectValue placeholder="Choose a plant" />
//               </SelectTrigger>
//               <SelectContent>
//                 {PLANTS.map((plant) => (
//                   <SelectItem key={plant} value={plant}>
//                     {plant}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </Card>

//           {error && (
//             <Card className="p-4 mb-8 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 flex gap-3">
//               <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
//               <p className="text-red-900 dark:text-red-100">{error}</p>
//             </Card>
//           )}

//           {/* Sensor Data Cards */}
//           {loading ? (
//             <div className="flex justify-center items-center py-12">
//               <Loader2 className="w-8 h-8 animate-spin text-green-600" />
//             </div>
//           ) : sensorData ? (
//             <>
//               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//                 {/* Temperature */}
//                 <Card className="p-6 hover:shadow-lg transition-shadow">
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="font-semibold">Temperature</h3>
//                     <Thermometer className="w-5 h-5 text-orange-500" />
//                   </div>
//                   <p className="text-3xl font-bold">{sensorData.temperature.toFixed(1)}°C</p>
//                   <p className="text-sm text-muted-foreground mt-2">Optimal: 18-24°C</p>
//                 </Card>

//                 {/* Humidity */}
//                 <Card className="p-6 hover:shadow-lg transition-shadow">
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="font-semibold">Humidity</h3>
//                     <Droplets className="w-5 h-5 text-blue-500" />
//                   </div>
//                   <p className="text-3xl font-bold">{sensorData.humidity.toFixed(1)}%</p>
//                   <p className="text-sm text-muted-foreground mt-2">Optimal: 50-70%</p>
//                 </Card>

//                 {/* Light Intensity */}
//                 <Card className="p-6 hover:shadow-lg transition-shadow">
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="font-semibold">Light</h3>
//                     <Sun className="w-5 h-5 text-yellow-500" />
//                   </div>
//                   <p className="text-3xl font-bold">{sensorData.light_intensity.toFixed(0)} lux</p>
//                   <p className="text-sm text-muted-foreground mt-2">Optimal: 500-1000 lux</p>
//                 </Card>

//                 {/* Soil Moisture */}
//                 <Card className="p-6 hover:shadow-lg transition-shadow">
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="font-semibold">Soil</h3>
//                     <Leaf className="w-5 h-5 text-green-600" />
//                   </div>
//                   <p className="text-3xl font-bold">{sensorData.soil_moisture}</p>
//                   <p className="text-sm text-muted-foreground mt-2">Status indicator</p>
//                 </Card>
//               </div>

//               {/* Prediction Section */}
//               <Card className="p-8">
//                 <h2 className="text-2xl font-bold mb-4">Water Requirement Prediction</h2>
//                 <p className="text-muted-foreground mb-6">
//                   Get AI-powered predictions on whether your {plantName} needs water based on current environmental
//                   conditions.
//                 </p>
//                 <Button
//                   onClick={handlePredict}
//                   disabled={predicting}
//                   className="bg-green-600 hover:bg-green-700 text-white"
//                 >
//                   {predicting ? (
//                     <>
//                       <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                       Predicting...
//                     </>
//                   ) : (
//                     "Predict Water Requirement"
//                   )}
//                 </Button>
//                 {prediction && (
//                   <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
//                     <p className="text-lg font-semibold text-green-900 dark:text-green-100">{prediction.prediction}</p>
//                     <p className="text-sm text-green-800 dark:text-green-200 mt-2">
//                       Confidence: {(prediction.confidence * 100).toFixed(1)}%
//                     </p>
//                   </div>
//                 )}
//               </Card>
//             </>
//           ) : null}
//         </div>
//       </main>
//     </>
//   )
// }

"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import {
  Droplets,
  Thermometer,
  Sun,
  Leaf,
  Loader2,
  AlertCircle
} from "lucide-react"

interface SensorData {
  plant_name: string
  temperature: number
  humidity: number
  light_intensity: number
  soil_moisture: string
}

interface PredictionResponse {
  prediction: string
  confidence: number
}

const PLANTS = ["Aloe Vera", "Money Plant", "Rose"]
const API_BASE_URL = "https://iot-backend-qawt.onrender.com"
// const API_BASE_URL = "http://127.0.0.1:8000"

export default function Dashboard() {
  const [plantName, setPlantName] = useState("Aloe Vera")
  const [sensorData, setSensorData] = useState<SensorData | null>(null)
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [predicting, setPredicting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSensorData = async () => {
      setLoading(true)
      setError(null)
      try {
        // ✅ Check backend health
        const healthResponse = await fetch(`${API_BASE_URL}/`)
        if (!healthResponse.ok) {
          throw new Error("Backend is not available")
        }

        // ✅ Fetch readings
        const response = await fetch(`${API_BASE_URL}/get_readings`)
        if (!response.ok) {
          throw new Error("Failed to fetch sensor data")
        }

        const data = await response.json()
        const readings = data.readings || []

        // ✅ Extract latest reading
        if (readings.length > 0) {
          const latestReading = readings[readings.length - 1]
          setSensorData({
            plant_name: latestReading.plant_name || "Aloe Vera",
            temperature: latestReading.temperature || 22,
            humidity: latestReading.humidity || 65,
            light_intensity: latestReading.light_intensity || 700,
            soil_moisture:
              latestReading.soil_moisture?.toString() || "Moist",
          })
        } else {
          setSensorData({
            plant_name: "Aloe Vera",
            temperature: 22,
            humidity: 65,
            light_intensity: 700,
            soil_moisture: "Moist",
          })
        }
      } catch (err) {
        console.error("Failed to fetch sensor data:", err)
        setError("Unable to connect to backend. Please check your connection.")
      } finally {
        setLoading(false)
      }
    }

    fetchSensorData()
    const interval = setInterval(fetchSensorData, 60000) // auto-refresh every 1 min
    return () => clearInterval(interval)
  }, [])

  const handlePredict = async () => {
    if (!sensorData) return

    setPredicting(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/predict/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plant_name: plantName,
          temperature: sensorData.temperature,
          humidity: sensorData.humidity,
          light_intensity: sensorData.light_intensity,
          soil_moisture: sensorData.soil_moisture,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get prediction")
      }

      const data: PredictionResponse = await response.json()
      setPrediction(data)
    } catch (err) {
      console.error("Prediction failed:", err)
      setError("Unable to get prediction. Please try again.")
    } finally {
      setPredicting(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor your plant's real-time environmental data
            </p>
          </div>

          {/* <Card className="p-6 mb-8">
            <label className="block text-sm font-medium mb-3">Select Plant</label>
            <Select value={plantName} onValueChange={setPlantName}>
              <SelectTrigger className="w-full md:w-64">
                <SelectValue placeholder="Choose a plant" />
              </SelectTrigger>
              <SelectContent>
                {PLANTS.map((plant) => (
                  <SelectItem key={plant} value={plant}>
                    {plant}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card> */}
           {/* Plant Info */}
          {sensorData && (
            <Card className="p-6 mb-8">
              <h2 className="text-xl font-semibold">Plant Name</h2>
              <p className="text-2xl font-bold mt-2">{sensorData.plant_name}</p>
            </Card>
          )}

          {error && (
            <Card className="p-4 mb-8 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-900 dark:text-red-100">{error}</p>
            </Card>
          )}

          {/* Sensor Data Section */}
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-green-600" />
            </div>
          ) : sensorData ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Temperature */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Temperature</h3>
                    <Thermometer className="w-5 h-5 text-orange-500" />
                  </div>
                  <p className="text-3xl font-bold">
                    {sensorData.temperature.toFixed(1)}°C
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Optimal: 18-24°C
                  </p>
                </Card>

                {/* Humidity */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Humidity</h3>
                    <Droplets className="w-5 h-5 text-blue-500" />
                  </div>
                  <p className="text-3xl font-bold">
                    {sensorData.humidity.toFixed(1)}%
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Optimal: 50-70%
                  </p>
                </Card>

                {/* Light Intensity */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Light</h3>
                    <Sun className="w-5 h-5 text-yellow-500" />
                  </div>
                  <p className="text-3xl font-bold">
                    {sensorData.light_intensity.toFixed(0)} lux
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Optimal: 500–1000 lux
                  </p>
                </Card>

                {/* Soil Moisture */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Soil</h3>
                    <Leaf className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-3xl font-bold">
                    {sensorData.soil_moisture}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Status indicator
                  </p>
                </Card>
              </div>

              {/* Prediction Section */}
              <Card className="p-8">
                <h2 className="text-2xl font-bold mb-4">
                  Water Requirement Prediction
                </h2>
                <p className="text-muted-foreground mb-6">
                  Get AI-powered predictions on whether your {plantName} needs
                  water based on current environmental conditions.
                </p>

                <Button
                  onClick={handlePredict}
                  disabled={predicting}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  {predicting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Predicting...
                    </>
                  ) : (
                    "Predict Water Requirement"
                  )}
                </Button>

                {prediction && (
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                    <p className="text-lg font-semibold text-green-900 dark:text-green-100">
                      {prediction.prediction}
                    </p>
                    {/* <p className="text-sm text-green-800 dark:text-green-200 mt-2">
                      Confidence: {(prediction.confidence * 100).toFixed(1)}%
                    </p> */}
                  </div>
                )}
              </Card>
            </>
          ) : null}
        </div>
      </main>
    </>
  )
}
