import { useEffect, useState } from 'react'
import BrailleScript from './BrarilleData/BrailleScript.json'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'

function brailleConvertor(text){
  if(!text) return ""
  const result = text.split("").map((ch) => BrailleScript[ch] || ch).join("")
  return result  
}

function App() {
  const [braille, setBraille] = useState("")
  const [copyStatus, setCopyStatus] = useState('');

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition()

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus(label);
      setTimeout(() => setCopyStatus(''), 2000); // Clear message after 2 seconds
    } catch (err) {
      setCopyStatus('Failed to copy!');
      console.error('Failed to copy text: ', err);
    }
  };

  if (!browserSupportsSpeechRecognition) {
    return alert('Web Speech API is not available in this browser')
  }

  useEffect(() => {
    const converted = brailleConvertor(transcript)
    setBraille(converted)
  }, [transcript])

  const startListening = () => SpeechRecognition.startListening({ continuous: false, language:"en-IN" })
 
  return (
    <>
      <div className='mt-5 ml-5'>
        <h1>Speech to Braille Convertor</h1>
        <div className='flex flex-col'>
          <div className='mt-4'>
          <div className='flex'>
            <button className='mt-4 outline-none border-none bg-blue-500 text-black rounded p-2 hover:bg-green-500 hover:cursor-pointer '
            onClick={startListening}>Convert</button>
            <button className='mt-4 ml-2 outline-none border-none bg-blue-500 text-black rounded p-2 hover:bg-red-500 hover:cursor-pointer '
            onClick={SpeechRecognition.startListening}
            >Stop</button>
            <button className='mt-4 ml-2 outline-none border-none bg-blue-500 text-black rounded p-2 hover:bg-yellow-500 hover:cursor-pointer '
            onClick={resetTranscript}
            >Reset</button>
          </div>
        </div>
        <div className='mt-2'>
          {
            listening ? (<span className='text-green-500'>Listening...</span>) : (<span className='text-red-500'>Not listening...</span>)
          }
          <div className='flex flex-col '>
            <div>
              <h4 className='font-bold mb-0.5'>Braille Output</h4>
                <div>
                  <div className='rounded inline tracking-wider wrap-break-word'>
                    <p className='rounded bg-[#ffffff3e] inline text-3xl'>{braille || "Waithing for input..."}</p>
                  </div>
                  <button onClick={() => handleCopy(braille, "braille")}>📋</button>
                </div>
                {copyStatus === 'braille' && (<span className='text-orange-400 text-sm mt-3 inline-block'>✅Braille copied!</span>)}
            </div>
            <div>
              <h4 className='font-bold mb-0.5'>Text</h4>
                <div>
                  <div className='rounded inline tracking-wider wrap-break-word'>
                    <p className='rounded bg-[#ffffff3e] inline text-3xl'>{transcript || "Waiting for input..."}</p>
                  </div>
                  <button onClick={() => handleCopy(transcript, "transcript")}>📋</button>
                </div>
                    {copyStatus === 'transcript' && (<span className='text-orange-400 text-sm mt-3 inline-block'>✅Text copied!</span>)}
                
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}

export default App
