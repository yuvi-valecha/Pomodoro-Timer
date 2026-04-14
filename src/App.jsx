import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const longBreak = () => {
    setMode("long break")
    setTime(20*60*1000)
    setIsActive(false)
  }
  const shortBreak = () => {
    setMode("short break")
    setTime(5*60*1000)
    setIsActive(false)
  }
  const focusMode = () => {
    setMode("focus")
    setTime(25*60*1000)
    setIsActive(false)
  }
  const [mode, setMode] = useState("focus")
  const [time, setTime] = useState(25*60*1000)
  const [isActive, setIsActive] = useState(false)
  useEffect(() => {
    if(isActive){
      const interval = setInterval(() => {
        
        setTime((prevTime) => Math.max(0, prevTime-1000))
        
      }, 1000)
      return () => clearInterval(interval)
    }
  },[isActive])

  useEffect(() =>{
    if(time <= 0){
      alert("Time's up")
      setIsActive(false)
      if(mode == "focus"){
        setMode("short break")
        setTime(5*60*1000)
      } 
      else if(mode == "short break"){
        setMode("focus")
        setTime(25*60*1000)
      } 
    }
  },[time])

  const resetTimer = () => {
    setIsActive(false)
    if(mode == "focus") setTime(25*60*1000)
    if(mode == "short break") setTime(5*60*1000)
    if(mode == "long break") setTime(20*60*1000)
  }

  let seconds = Math.floor((time/1000) % 60).toString().padStart(2,'0')
  let minutes = Math.floor((time/(1000*60)) % 60).toString().padStart(2,'0')

  return (
    <>
      <div className='w-full h-screen bg-red-200'>
        <div className='flex flex-col items-center'>
          <header className='flex flex-col items-center'>
            <h1 className='text-6xl md:text-8xl text-blue-800 font-serif font-bold tracking-tight mt-10'>FocusFlow</h1>
            <h2 className='text-2xl md:text-3xl text-blue-500 font-mono mt-2'>Your Pomodoro Timer</h2>
          </header>
          <main>
            <div className='text-green-600 flex flex-col items-center'>
              <div className='flex gap-6 md:gap-14 mt-18 font-bold text-sm md:text-lg'>
                <div onClick={() => {focusMode()}} className='border rounded-full px-3 py-2 cursor-pointer  border-indigo-600'>Focus</div>
                <div onClick={() => {shortBreak()}} className='border rounded-full cursor-pointer  px-3 py-2 border-indigo-600'>short break</div>
                <div onClick={() => {longBreak()}} className='border rounded-full cursor-pointer px-3 py-2 border-indigo-600'>long break</div>
              </div>
              <div className='text-2xl md:text-3xl mt-3'>You are in {mode.toUpperCase()} mode</div>
            </div>
            <div className='flex justify-center mt-6 text-8xl md:text-9xl text-red-400 font-bold tracking-wider'>
              <span>{minutes}</span>
              <span>:</span>
              <span>{seconds}</span>
            </div>
            <div className='flex justify-center gap-6 md:gap-10 text-4xl md:text-5xl mt-8 md:mt-10 text-red-400'>
              <button onClick={() => {setIsActive(!isActive)}} className='border-3 rounded-full px-8 pb-2 pt-1 cursor-pointer'>{isActive ? "Pause" : "start"}</button>
              <div onClick={() => {resetTimer()}} className='mt-1 md:mt-2 cursor-pointer'>
                <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-timer-reset-icon lucide-timer-reset"><path d="M10 2h4"/><path d="M12 14v-4"/><path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6"/><path d="M9 17H4v5"/></svg>
              </div>
            </div>
          </main>
        </div>

      </div>
    </>
  )
}

export default App
