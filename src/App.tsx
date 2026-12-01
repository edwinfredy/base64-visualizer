import { useEffect, useRef, useState } from 'react'
import './App.css'

const BASE64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

function App() {
  const [text, setText] = useState('')
  const [stage, setStage] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const timers = useRef<number[]>([])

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

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  function delay() {
    return new Promise<void>((resolve) => {
      const timer = window.setTimeout(() => resolve(), 500)
      timers.current.push(timer)
    })
  }

  function handleTextChange(value: string) {
    if (isAnimating) return
    setText(value)
    setStage(0)
  }

  async function keepGoing() {
    if (isAnimating) return
    setIsAnimating(true)

    if (stage === 0) {
      setStage(1)
      const characters = Array.from(text)
      const binaryGroups: string[] = []
      setText(characters.join(''))

      for (let index = 0; index < characters.length; index += 1) {
        await delay()
        const bytes = new TextEncoder().encode(characters[index])
        binaryGroups.push(
          Array.from(bytes, (byte) => byte.toString(2).padStart(8, '0')).join(''),
        )
        const remainingText = characters.slice(index + 1).join('')
        setText(`${binaryGroups.join(' ')}${remainingText ? ` ${remainingText}` : ''}`)
      }
    }

    else if (stage === 1) {
      setStage(2)
      let animatedText = text
      const spaceCount = text.split(' ').length - 1
      for (let index = 0; index < spaceCount; index += 1) {
        await delay()
        animatedText = animatedText.replace(' ', '')
        setText(animatedText)
      }
    }

    else if (stage === 2) {
      setStage(3)
      let animatedText = text
      const separatorCount = Math.floor((text.length - 1) / 6)
      for (let index = 0; index < separatorCount; index += 1) {
        await delay()
        const insertionIndex = (index + 1) * 6 + index
        animatedText = `${animatedText.slice(0, insertionIndex)} ${animatedText.slice(insertionIndex)}`
        setText(animatedText)
      }
    }

    else if (stage === 3) {
      setStage(4)
      const groups = text.split(' ')
      const lastGroupIndex = groups.length - 1
      const paddingNeeded = groups[lastGroupIndex]
        ? 6 - groups[lastGroupIndex].length
        : 0
      for (let index = 0; index < paddingNeeded; index += 1) {
        await delay()
        groups[lastGroupIndex] += '0'
        setText(groups.join(' '))
      }
    }

    else if (stage === 4) {
      setStage(5)
      const groups = text.split(' ')
      for (let index = 0; index < groups.length; index += 1) {
        await delay()
        groups[index] = Number.parseInt(groups[index], 2).toString(10)
        setText(groups.join(' '))
      }
    }

    else if (stage === 5) {
      setStage(6)
      const decimals = text.split(' ')
      let animatedText = text
      let offset = 0
      for (let index = 0; index < decimals.length; index += 1) {
        await delay()
        const decimal = decimals[index]
        const character = BASE64_ALPHABET.charAt(Number(decimal))
        const replacedLength = decimal.length + (index < decimals.length - 1 ? 1 : 0)
        animatedText = `${animatedText.slice(0, offset)}${character}${animatedText.slice(offset + replacedLength)}`
        setText(animatedText)
        offset += character.length
      }
    }

    else if (stage === 6) {
      setStage(7)
      const paddingNeeded = Math.ceil(text.length / 4) * 4 - text.length
      let animatedText = text
      for (let index = 0; index < paddingNeeded; index += 1) {
        await delay()
        animatedText += '='
        setText(animatedText)
      }
    }

    setIsAnimating(false)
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
        disabled={isAnimating}
        onChange={(event) => handleTextChange(event.target.value)}
      />
      {stage < 7 ? (
        <button type="button" onClick={keepGoing} disabled={isAnimating || (stage === 0 && !text)}>
          {isAnimating ? 'Converting...' : stage === 0 ? 'Visualize' : 'Keep Going'}
        </button>
      ) : (
        <button type="button" onClick={() => handleTextChange('')}>Start Over</button>
      )}
    </main>
  )
}

export default App
