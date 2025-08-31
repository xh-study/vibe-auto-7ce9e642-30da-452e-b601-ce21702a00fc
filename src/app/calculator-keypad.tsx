'use client'

import { CalculatorState } from './page'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface CalculatorKeypadProps {
  state: CalculatorState
  onUpdateState: (updates: Partial<CalculatorState>) => void
  onAddToHistory: (entry: string) => void
}

export function CalculatorKeypad({ state, onUpdateState, onAddToHistory }: CalculatorKeypadProps) {
  const handleNumberClick = (num: string) => {
    if (state.waitingForOperand) {
      onUpdateState({
        display: num,
        waitingForOperand: false,
      })
    } else {
      onUpdateState({
        display: state.display === '0' ? num : state.display + num,
      })
    }
  }

  const handleDecimalClick = () => {
    if (state.waitingForOperand) {
      onUpdateState({
        display: '0.',
        waitingForOperand: false,
      })
    } else if (state.display.indexOf('.') === -1) {
      onUpdateState({
        display: state.display + '.',
      })
    }
  }

  const handleOperatorClick = (nextOperator: string) => {
    const inputValue = parseFloat(state.display)

    if (state.previousValue === null) {
      onUpdateState({
        previousValue: inputValue,
        operator: nextOperator,
        waitingForOperand: true,
      })
    } else if (state.operator) {
      const currentValue = state.previousValue || 0
      const newValue = calculate(currentValue, inputValue, state.operator)

      onAddToHistory(`${currentValue} ${state.operator} ${inputValue} = ${newValue}`)

      onUpdateState({
        display: String(newValue),
        previousValue: newValue,
        operator: nextOperator,
        waitingForOperand: true,
      })
    }
  }

  const handleEqualsClick = () => {
    if (state.operator && state.previousValue !== null) {
      const inputValue = parseFloat(state.display)
      const currentValue = state.previousValue
      const newValue = calculate(currentValue, inputValue, state.operator)

      onAddToHistory(`${currentValue} ${state.operator} ${inputValue} = ${newValue}`)

      onUpdateState({
        display: String(newValue),
        previousValue: null,
        operator: null,
        waitingForOperand: true,
      })
    }
  }

  const handleClearClick = () => {
    onUpdateState({
      display: '0',
      previousValue: null,
      operator: null,
      waitingForOperand: false,
    })
  }

  const handleAllClearClick = () => {
    onUpdateState({
      display: '0',
      previousValue: null,
      operator: null,
      waitingForOperand: false,
      memory: 0,
    })
  }

  const handleMemoryClick = (operation: string) => {
    const currentValue = parseFloat(state.display)
    let newMemory = state.memory

    switch (operation) {
      case 'MS':
        newMemory = currentValue
        break
      case 'MR':
        onUpdateState({
          display: String(state.memory),
          waitingForOperand: true,
        })
        break
      case 'M+':
        newMemory = state.memory + currentValue
        break
      case 'M-':
        newMemory = state.memory - currentValue
        break
      case 'MC':
        newMemory = 0
        break
    }

    onUpdateState({ memory: newMemory })
  }

  const handleFunctionClick = (func: string) => {
    const currentValue = parseFloat(state.display)
    let result: number

    switch (func) {
      case 'sin':
        result = state.isRadians ? Math.sin(currentValue) : Math.sin(currentValue * Math.PI / 180)
        break
      case 'cos':
        result = state.isRadians ? Math.cos(currentValue) : Math.cos(currentValue * Math.PI / 180)
        break
      case 'tan':
        result = state.isRadians ? Math.tan(currentValue) : Math.tan(currentValue * Math.PI / 180)
        break
      case 'asin':
        result = state.isRadians ? Math.asin(currentValue) : Math.asin(currentValue) * 180 / Math.PI
        break
      case 'acos':
        result = state.isRadians ? Math.acos(currentValue) : Math.acos(currentValue) * 180 / Math.PI
        break
      case 'atan':
        result = state.isRadians ? Math.atan(currentValue) : Math.atan(currentValue) * 180 / Math.PI
        break
      case 'log':
        result = Math.log10(currentValue)
        break
      case 'ln':
        result = Math.log(currentValue)
        break
      case 'sqrt':
        result = Math.sqrt(currentValue)
        break
      case 'x²':
        result = Math.pow(currentValue, 2)
        break
      case 'x³':
        result = Math.pow(currentValue, 3)
        break
      case 'xʸ':
        handleOperatorClick('^')
        return
      case 'eˣ':
        result = Math.exp(currentValue)
        break
      case '10ˣ':
        result = Math.pow(10, currentValue)
        break
      case 'π':
        result = Math.PI
        break
      case 'e':
        result = Math.E
        break
      case '±':
        result = -currentValue
        break
      case '1/x':
        result = 1 / currentValue
        break
      case 'x!':
        result = factorial(currentValue)
        break
      default:
        return
    }

    onAddToHistory(`${func}(${currentValue}) = ${result}`)
    onUpdateState({
      display: String(result),
      waitingForOperand: true,
    })
  }

  const calculate = (firstValue: number, secondValue: number, operator: string): number => {
    switch (operator) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '*':
        return firstValue * secondValue
      case '/':
        return firstValue / secondValue
      case '^':
        return Math.pow(firstValue, secondValue)
      case '%':
        return firstValue % secondValue
      default:
        return secondValue
    }
  }

  const factorial = (n: number): number => {
    if (n < 0) return NaN
    if (n === 0 || n === 1) return 1
    let result = 1
    for (let i = 2; i <= n; i++) {
      result *= i
    }
    return result
  }

  const basicButtons = [
    ['MC', 'MR', 'MS', 'M+', 'M-'],
    ['AC', 'C', '±', '/', '%'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ]

  const scientificButtons = [
    ['sin', 'cos', 'tan', 'asin', 'acos', 'atan'],
    ['log', 'ln', '√', 'x²', 'x³', 'xʸ'],
    ['eˣ', '10ˣ', 'π', 'e', '1/x', 'x!'],
  ]

  const renderButton = (btn: string, index: number) => {
    const isNumber = /^[0-9]$/.test(btn)
    const isOperator = /^[+\-*/^]$/.test(btn)
    const isFunction = /^[a-zA-Z]+$/.test(btn) || btn === '√' || btn === 'x²' || btn === 'x³' || btn === 'xʸ' || btn === 'eˣ' || btn === '10ˣ' || btn === '1/x' || btn === 'x!'
    const isMemory = btn.startsWith('M')
    const isSpecial = btn === 'AC' || btn === 'C' || btn === '=' || btn === '±' || btn === '.' || btn === '%' || btn === 'π' || btn === 'e'

    const handleClick = () => {
      if (isNumber || btn === '.') {
        if (btn === '.') {
          handleDecimalClick()
        } else {
          handleNumberClick(btn)
        }
      } else if (isOperator) {
        handleOperatorClick(btn)
      } else if (btn === '=') {
        handleEqualsClick()
      } else if (btn === 'AC') {
        handleAllClearClick()
      } else if (btn === 'C') {
        handleClearClick()
      } else if (isMemory) {
        handleMemoryClick(btn)
      } else if (isFunction || btn === 'π' || btn === 'e') {
        handleFunctionClick(btn)
      }
    }

    return (
      <Button
        key={`${btn}-${index}`}
        variant={isNumber ? 'default' : 'outline'}
        size="lg"
        className={cn(
          'h-14 text-lg font-medium',
          isNumber && 'bg-slate-700 hover:bg-slate-600',
          isOperator && 'bg-orange-600 hover:bg-orange-700 text-white',
          btn === '=' && 'bg-green-600 hover:bg-green-700 text-white',
          isFunction && 'bg-slate-600 hover:bg-slate-500 text-slate-200',
          isMemory && 'bg-slate-600 hover:bg-slate-500 text-slate-200',
          (btn === 'AC' || btn === 'C') && 'bg-red-600 hover:bg-red-700 text-white',
          btn === '0' && 'col-span-2',
          btn === '=' && 'col-span-2'
        )}
        onClick={handleClick}
      >
        {btn}
      </Button>
    )
  }

  return (
    <div className="space-y-4">
      {state.mode === 'scientific' && (
        <div className="space-y-2">
          {scientificButtons.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-6 gap-2">
              {row.map((btn, btnIndex) => renderButton(btn, btnIndex))}
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2">
        {basicButtons.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-4 gap-2">
            {row.map((btn, btnIndex) => renderButton(btn, btnIndex))}
          </div>
        ))}
      </div>
    </div>
  )
}