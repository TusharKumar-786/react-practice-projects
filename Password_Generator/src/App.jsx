
import { useCallback, useEffect, useRef, useState } from "react"
import './App.css'

const App = () => {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (number) str += "0123456789"
    if (char) str += "!@#$%^&*()~?><;:{}]["

    for (let i = 0; i < length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(randomIndex)
    }

    setPassword(pass)

  }, [length, number, char])

  const copyPassword = () => {
    passwordRef.current?.select()
    navigator.clipboard.writeText(password)
  }

  useEffect(() => {
    passwordGenerator()
  }, [passwordGenerator])

 
return (
  <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-indigo-950 flex items-center justify-center px-4">

    <div className="w-full max-w-lg bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl p-7">

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white tracking-wide">
          Password <span className="text-indigo-400">Generator</span>
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          Generate a secure password instantly
        </p>
      </div>

      {/* Password Input */}
      <div className="flex bg-gray-900 border border-gray-700 rounded-xl overflow-hidden focus-within:border-indigo-500 transition-all duration-300">

        <input
          type="text"
          value={password}
          className="outline-none w-full bg-transparent text-white px-4 py-3 tracking-wider"
          placeholder="Your password..."
          readOnly
          ref={passwordRef}
        />

        <button
          onClick={copyPassword}
          className="bg-indigo-600 text-white px-6 font-semibold
          hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/30
          hover:scale-105 active:scale-95
          transition-all duration-300 ease-in-out"
        >
          Copy
        </button>

      </div>

      {/* Settings */}
      <div className="mt-7 space-y-5">

        {/* Password Length */}
        <div>
          <div className="flex justify-between text-sm mb-3">
            <label className="text-gray-300 font-medium">
              Password Length
            </label>
            <span className="text-indigo-400 font-bold">
              {length}
            </span>
          </div>

          <input
            type="range"
            min={6}
            max={100}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        {/* Checkboxes */}
        <div className="flex items-center justify-between gap-3">

          <label className="flex items-center gap-2 text-gray-300 cursor-pointer hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={number}
              id="numberInput"
              onChange={() => setNumber(prev => !prev)}
              className="w-4 h-4 accent-indigo-500 cursor-pointer"
            />
            Numbers
          </label>

          <label className="flex items-center gap-2 text-gray-300 cursor-pointer hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={char}
              id="charInput"
              onChange={() => setChar(prev => !prev)}
              className="w-4 h-4 accent-indigo-500 cursor-pointer"
            />
            Characters
          </label>

        </div>

      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-500 mt-8">
        Secure password generation · Keep your accounts safe
      </p>

    </div>
  </div>
)

}

export default App
