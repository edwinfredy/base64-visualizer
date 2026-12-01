import { useState } from 'react'
import './App.css'

const BASE64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

function App() {
  const [text, setText] = useState('')
  const [stage, setStage] = useState(0)

  const stages = [
    'Enter Some Text',
    'Converting to Binary',
    'Removing Spaces',
    'Dividing into groups of 6 bits',
    'Padding last group to make 6 bits',
    'Converting groups to decimal',
    'Mapping decimals to Base64 characters',
    'Adding final padding',
  ]

  function handleTextChange(value: string) {
    setText(value)
    setStage(0)
  }

  function keepGoing() {
    if (stage === 0) {
      const bytes = new TextEncoder().encode(text)
      setText(Array.from(bytes, (byte) => byte.toString(2).padStart(8, '0')).join(' '))
      setStage(1)
      return
    }

    if (stage === 1) {
      setText(text.replaceAll(' ', ''))
      setStage(2)
      return
    }

    if (stage === 2) {
      setText(text.match(/.{1,6}/g)?.join(' ') ?? '')
      setStage(3)
      return
    }

    if (stage === 3) {
      const groups = text.split(' ')
      const lastGroupIndex = groups.length - 1
      if (groups[lastGroupIndex]) {
        groups[lastGroupIndex] = groups[lastGroupIndex].padEnd(6, '0')
      }
      setText(groups.join(' '))
      setStage(4)
      return
    }

    if (stage === 4) {
      setText(
        text
          ? text
              .split(' ')
              .map((group) => Number.parseInt(group, 2).toString(10))
              .join(' ')
          : '',
      )
      setStage(5)
      return
    }

    if (stage === 5) {
      setText(
        text
          ? text
              .split(' ')
              .map((decimal) => BASE64_ALPHABET.charAt(Number(decimal)))
              .join('')
          : '',
      )
      setStage(6)
      return
    }

    if (stage === 6) {
      setText(text.padEnd(Math.ceil(text.length / 4) * 4, '='))
      setStage(7)
    }
  }

  return (
    <main className="text-entry">
      <h1>Viz64</h1>
      <h2>A Simple Base64 Encoding Visualizer</h2>
      <label htmlFor="text-input">{stages[stage]}</label>
      <textarea
        id="text-input"
        name="text"
        placeholder="Enter some text..."
        value={text}
        onChange={(event) => handleTextChange(event.target.value)}
      />
      {stage < 7 ? (
        <button type="button" onClick={keepGoing} disabled={stage === 0 && !text}>
          {stage === 0 ? 'Visualize' : 'Keep Going'}
        </button>
      ) : (
        <button type="button" onClick={() => handleTextChange('')}>Start Over</button>
      )}
    </main>
  )
}

export default App
