'use client'

import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Trash2 } from 'lucide-react'

interface CalculatorHistoryProps {
  history: string[]
  onClearHistory: () => void
  isVisible: boolean
}

export function CalculatorHistory({ history, onClearHistory, isVisible }: CalculatorHistoryProps) {
  if (!isVisible) return null

  return (
    <div className="bg-slate-800 rounded-2xl shadow-2xl p-6 h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-white">History</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          className="text-slate-400 hover:text-white"
          disabled={history.length === 0}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="h-96">
        <div className="space-y-2">
          {history.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No calculations yet</p>
          ) : (
            history.map((entry, index) => (
              <div
                key={index}
                className="bg-slate-700 rounded-lg p-3 text-sm text-slate-200 font-mono"
              >
                {entry}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}