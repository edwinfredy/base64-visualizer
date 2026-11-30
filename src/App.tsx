import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [binary, setBinary] = useState('')

  function visualize() {
    const bytes = new TextEncoder().encode(text)
    setBinary(Array.from(bytes, (byte) => byte.toString(2).padStart(8, '0')).join(' '))
  }

  return (
    <main className="text-entry">
      <h1>Viz64</h1>
      <label htmlFor="text-input">Enter Some Text</label>
      <textarea
        id="text-input"
        name="text"
        placeholder="Enter some text..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="button" onClick={visualize}>Visualize</button>
      <label htmlFor="binary-output">Converting to Binary</label>
      <textarea id="binary-output" aria-label="Binary output" value={binary} readOnly />
      <label htmlFor="remove-spaces">Removing Spaces</label>
      <button type="button">Keep Going</button>
      <textarea id="remove-spaces" aria-label="Removing Spaces output" readOnly />
      <label htmlFor="groups-of-six">Dividing into groups of 6 bits</label>
      <button type="button">Keep Going</button>
      <textarea id="groups-of-six" aria-label="Groups of 6 bits output" readOnly />
      <label htmlFor="padded-group">Padding last group to make 6 bits</label>
      <button type="button">Keep Going</button>
      <textarea id="padded-group" aria-label="Padded group output" readOnly />
      <label htmlFor="decimal-groups">Converting groups to decimal</label>
      <button type="button">Keep Going</button>
      <textarea id="decimal-groups" aria-label="Decimal groups output" readOnly />
      <label htmlFor="base64-characters">Mapping decimals to base64 Characters</label>
      <button type="button">Keep Going</button>
      <textarea id="base64-characters" aria-label="Base64 characters output" readOnly />
      <label htmlFor="final-padding">Adding final padding</label>
      <textarea id="final-padding" aria-label="Final padding output" readOnly />
    </main>
  )
}

export default App
