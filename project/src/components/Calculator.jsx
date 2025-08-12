import { useState } from 'react'

function Calculator() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const handleOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForNewValue(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const Button = ({ onClick, className, children, ...props }) => (
    <button
      onClick={onClick}
      className={`h-16 text-xl font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-150 active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  )

  return (
    <div className="max-w-xs mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
      <div className="bg-gray-900 p-6">
        <div className="text-right text-white text-3xl font-mono h-12 flex items-center justify-end overflow-hidden">
          {display}
        </div>
      </div>
      
      <div className="p-4 grid grid-cols-4 gap-3">
        <Button 
          onClick={handleClear}
          className="col-span-2 bg-red-500 hover:bg-red-600 text-white"
        >
          Clear
        </Button>
        <Button 
          onClick={() => handleOperation('÷')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        >
          ÷
        </Button>
        <Button 
          onClick={() => handleOperation('×')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        >
          ×
        </Button>

        <Button 
          onClick={() => handleNumber(7)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          7
        </Button>
        <Button 
          onClick={() => handleNumber(8)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          8
        </Button>
        <Button 
          onClick={() => handleNumber(9)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          9
        </Button>
        <Button 
          onClick={() => handleOperation('-')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        >
          -
        </Button>

        <Button 
          onClick={() => handleNumber(4)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          4
        </Button>
        <Button 
          onClick={() => handleNumber(5)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          5
        </Button>
        <Button 
          onClick={() => handleNumber(6)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          6
        </Button>
        <Button 
          onClick={() => handleOperation('+')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        >
          +
        </Button>

        <Button 
          onClick={() => handleNumber(1)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          1
        </Button>
        <Button 
          onClick={() => handleNumber(2)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          2
        </Button>
        <Button 
          onClick={() => handleNumber(3)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          3
        </Button>
        <Button 
          onClick={handleEquals}
          className="row-span-2 bg-blue-500 hover:bg-blue-600 text-white"
        >
          =
        </Button>

        <Button 
          onClick={() => handleNumber(0)}
          className="col-span-2 bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          0
        </Button>
        <Button 
          onClick={handleDecimal}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          .
        </Button>
      </div>
    </div>
  )
}

export default Calculator