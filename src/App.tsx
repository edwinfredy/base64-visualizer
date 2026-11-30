import { useState } from 'react'
import './App.css'

const BASE64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

function App() {
  const [text, setText] = useState('')
  const [binary, setBinary] = useState('')
  const [binaryWithoutSpaces, setBinaryWithoutSpaces] = useState('')
  const [groupsOfSix, setGroupsOfSix] = useState('')
  const [paddedGroups, setPaddedGroups] = useState('')
  const [decimalGroups, setDecimalGroups] = useState('')
  const [base64Characters, setBase64Characters] = useState('')
  const [finalBase64, setFinalBase64] = useState('')

  function visualize() {
    const bytes = new TextEncoder().encode(text)
    setBinary(Array.from(bytes, (byte) => byte.toString(2).padStart(8, '0')).join(' '))
  }

  function padLastGroup() {
    const groups = groupsOfSix.split(' ')
    const lastGroupIndex = groups.length - 1
    if (groups[lastGroupIndex]) {
      groups[lastGroupIndex] = groups[lastGroupIndex].padEnd(6, '0')
    }
    setPaddedGroups(groups.join(' '))
  }

  function addFinalPadding() {
    const characters = base64Characters.replaceAll(' ', '')
    setFinalBase64(characters.padEnd(Math.ceil(characters.length / 4) * 4, '='))
  }

  return (
    <main className="text-entry">
      <h1>Viz64</h1>
      <h2>A Simple Base64 Encoding Visualizer</h2>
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
      <button type="button" onClick={() => setBinaryWithoutSpaces(binary.replaceAll(' ', ''))}>Keep Going</button>
      <label htmlFor="remove-spaces">Removing Spaces</label>
      <textarea id="remove-spaces" aria-label="Removing Spaces output" value={binaryWithoutSpaces} readOnly />
      <button
        type="button"
        onClick={() => setGroupsOfSix(binaryWithoutSpaces.match(/.{1,6}/g)?.join(' ') ?? '')}
      >
        Keep Going
      </button>
      <label htmlFor="groups-of-six">Dividing into groups of 6 bits</label>
      <textarea id="groups-of-six" aria-label="Groups of 6 bits output" value={groupsOfSix} readOnly />
      <button type="button" onClick={padLastGroup}>Keep Going</button>
      <label htmlFor="padded-group">Padding last group to make 6 bits</label>
      <textarea id="padded-group" aria-label="Padded group output" value={paddedGroups} readOnly />
      <button
        type="button"
        onClick={() =>
          setDecimalGroups(
            paddedGroups
              ? paddedGroups
                  .split(' ')
                  .map((group) => Number.parseInt(group, 2).toString(10))
                  .join(' ')
              : '',
          )
        }
      >
        Keep Going
      </button>
      <label htmlFor="decimal-groups">Converting groups to decimal</label>
      <textarea id="decimal-groups" aria-label="Decimal groups output" value={decimalGroups} readOnly />
      <button
        type="button"
        onClick={() =>
          setBase64Characters(
            decimalGroups
              ? decimalGroups
                  .split(' ')
                  .map((decimal) => BASE64_ALPHABET.charAt(Number(decimal)))
                  .join(' ')
              : '',
          )
        }
      >
        Keep Going
      </button>
      <label htmlFor="base64-characters">Mapping decimals to base64 Characters</label>
      <textarea id="base64-characters" aria-label="Base64 characters output" value={base64Characters} readOnly />
      <button type="button" onClick={addFinalPadding}>Keep Going</button>
      <label htmlFor="final-padding">Adding final padding</label>
      <textarea id="final-padding" aria-label="Final padding output" value={finalBase64} readOnly />
    </main>
  )
}

export default App
