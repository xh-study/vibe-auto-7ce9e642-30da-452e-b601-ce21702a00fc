'use client'

import { CalculatorMode } from './page'
import { Button } from '@/components/ui/button'
import { History, RotateCcw, Sigma, Pi } from 'lucide-react'

interface CalculatorDisplayProps {
  display: string
  mode: CalculatorMode
  isRadians: boolean
  onToggleMode: () => void
  onToggleAngleMode: () => void
  onToggleHistory: () => void
}

export function CalculatorDisplay({
  display,
  mode,
  isRadians,
  onToggleMode,
  onToggleAngleMode,
  onToggleHistory,
}: CalculatorDisplayProps) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleMode}
            className="text-xs"
          >
            {mode === 'scientific' ? 'Scientific' : 'Basic'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleAngleMode}
            className="text-xs"
          >
            {isRadians ? 'Rad' : 'Deg'}
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleHistory}
          className="text-slate-400 hover:text-white"
        >
          <History className="h-4 w-4" />
        </Button>
      </div>

      <div className="bg-slate-900 rounded-xl p-6">
        <div className="text-right">
          <div className="text-4xl font-mono text-white break-all">
            {display}
          </div>
        </div>
      </div>
    </div>
  )
}