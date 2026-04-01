"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import { analyzeDrawing, type AnalysisResult } from "@/lib/mock-data"

type AnalysisStatus = "idle" | "uploading" | "analyzing" | "complete" | "error"

interface AnalysisContextType {
  file: File | null
  preview: string | null
  status: AnalysisStatus
  result: AnalysisResult | null
  error: string | null
  uploadFile: (file: File) => void
  startAnalysis: () => Promise<void>
  reset: () => void
}

const AnalysisContext = createContext<AnalysisContextType | null>(null)

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [status, setStatus] = useState<AnalysisStatus>("idle")
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const uploadFile = useCallback((newFile: File) => {
    setFile(newFile)
    setResult(null)
    setError(null)
    setStatus("idle")

    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
    }
    reader.readAsDataURL(newFile)
  }, [])

  const startAnalysis = useCallback(async () => {
    if (!file) return

    try {
      setStatus("uploading")
      // Simulate upload delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setStatus("analyzing")
      const analysisResult = await analyzeDrawing()

      setResult(analysisResult)
      setStatus("complete")
    } catch {
      setError("An error occurred during analysis. Please try again.")
      setStatus("error")
    }
  }, [file])

  const reset = useCallback(() => {
    setFile(null)
    setPreview(null)
    setStatus("idle")
    setResult(null)
    setError(null)
  }, [])

  return (
    <AnalysisContext.Provider
      value={{
        file,
        preview,
        status,
        result,
        error,
        uploadFile,
        startAnalysis,
        reset,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  )
}

export function useAnalysis() {
  const context = useContext(AnalysisContext)
  if (!context) {
    throw new Error("useAnalysis must be used within an AnalysisProvider")
  }
  return context
}
