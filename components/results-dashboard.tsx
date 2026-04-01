"use client"

import { useAnalysis } from "@/lib/analysis-context"
import { EmotionCard } from "@/components/results/emotion-card"
import { StressIndicatorsCard } from "@/components/results/stress-indicators-card"
import { ColorAnalysisCard } from "@/components/results/color-analysis-card"
import { PlacementCard } from "@/components/results/placement-card"
import { RecommendationsCard } from "@/components/results/recommendations-card"
import { InterpretationGuide } from "@/components/results/interpretation-guide"

export function ResultsDashboard() {
  const { result } = useAnalysis()

  if (!result) return null

  return (
    <div className="space-y-6">
      {/* Primary Emotion */}
      <EmotionCard
        primaryEmotion={result.primaryEmotion}
      />

      {/* Stress Indicators */}
      <StressIndicatorsCard indicators={result.stressIndicators} />

      {/* Analysis Details Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <ColorAnalysisCard colorAnalysis={result.colorAnalysis} />
        <PlacementCard placementAnalysis={result.placementAnalysis} />
      </div>

      {/* Recommendations */}
      <RecommendationsCard recommendations={result.recommendations} />

      {/* Interpretation Guide */}
      <InterpretationGuide />
    </div>
  )
}
