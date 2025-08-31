'use client'

import { useState, useEffect, useCallback } from 'react'
import { CalculatorDisplay } from './calculator-display'
import { CalculatorKeypad } from './calculator-keypad'
import { CalculatorHistory } from './calculator-history'

export type CalculatorMode = 'basic' | 'scientific'

export interface CalculatorState {
  display: string
  previousValue: number | null
  operator: string | null
  waitingForOperand: boolean
  memory: number
  history: string[]
  mode: CalculatorMode
  isRadians: boolean
}

export default function ScientificCalculator() {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: null,
    operator: null,
    waitingForOperand: false,
    memory: 0,
    history: [],
    mode: 'scientific',
    isRadians: true,
  })

  const [showHistory, setShowHistory] = useState(false)

  const addToHistory = useCallback((entry: string) => {
    setState(prev => ({
      ...prev,
      history: [entry, ...prev.history.slice(0, 9)]
    }))
  }, [])

  const clearHistory = useCallback(() => {
    setState(prev => ({ ...prev, history: [] }))
  }, [])

  const toggleMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      mode: prev.mode === 'basic' ? 'scientific' : 'basic'
    }))
  }, [])

  const toggleAngleMode = useCallback(() => {
    setState(prev => ({ ...prev, isRadians: !prev.isRadians }))
  }, [])

  const updateState = useCallback((updates: Partial<CalculatorState>) => {
    setState(prev => ({ ...prev, ...updates }))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">Scientific Calculator</h1>
          <p className="text-slate-400">Advanced calculations made simple</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-2xl shadow-2xl p-6">
              <CalculatorDisplay
                display={state.display}
                mode={state.mode}
                isRadians={state.isRadians}
                onToggleMode={toggleMode}
                onToggleAngleMode={toggleAngleMode}
                onToggleHistory={() => setShowHistory(!showHistory)}
              />
              <CalculatorKeypad
                state={state}
                onUpdateState={updateState}
                onAddToHistory={addToHistory}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <CalculatorHistory
              history={state.history}
              onClearHistory={clearHistory}
              isVisible={showHistory}
            />
          </div>
        </div>
      </div>
    </div>
  )
}