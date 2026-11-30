import './App.css'

function App() {
  return (
    <main className="text-entry">
      <h1>Viz64</h1>
      <label htmlFor="text-input">Enter Some Text</label>
      <textarea id="text-input" name="text" placeholder="Enter some text..." />
      <button type="button">Visualize</button>
      <label htmlFor="text-input">Converting to Binary</label>
      <textarea aria-label="Binary output" readOnly />
      <label htmlFor="remove-spaces">Removing Spaces</label>
      <textarea id="remove-spaces" aria-label="Removing Spaces output" readOnly />
      <label htmlFor="groups-of-six">Dividing into groups of 6 bits</label>
      <textarea id="groups-of-six" aria-label="Groups of 6 bits output" readOnly />
      <label htmlFor="padded-group">Padding last group to make 6 bits</label>
      <textarea id="padded-group" aria-label="Padded group output" readOnly />
      <label htmlFor="decimal-groups">Converting groups to decimal</label>
      <textarea id="decimal-groups" aria-label="Decimal groups output" readOnly />
      <label htmlFor="base64-characters">Mapping decimals to base64 Characters</label>
      <textarea id="base64-characters" aria-label="Base64 characters output" readOnly />
      <label htmlFor="final-padding">Adding final padding</label>
      <textarea id="final-padding" aria-label="Final padding output" readOnly />
    </main>
  )
}

export default App
