import { useState } from 'react'
import { motion } from 'framer-motion';
import './index.css'

function App() {
  const [ text, setText ] = useState<string>("");
  const maxLength = 100;

  return (
    <>
    <div className='min-h-screen flex justify-center items-center p-4 bg-gradient-to-br from-purple-300 via-pink-300 to-blue-300'>
      <motion.div 
      initial={{opacity: 0, y:40}}
      animate = {{ opacity: 1, y: 0}}
      transition={{duration: 0.4}}
      className='w-full max-w-md p-8 bg-white/50 backdrop-blur-md rounded-2xl shadow-2xl text-gray-800'>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={maxLength}
          placeholder='Start typing something...'
          className='w-full h-32 p-4 rounded-2xl bg-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 transition-all resize-none'>
       </textarea>

       <div className='flex justify-between items-center mt-3 text-sm'>
        <p className='text-gray-500'>Keep typing your thoughts</p>
        <motion.span 
        key={text.length}
        initial={{opacity:0, scale: 0.7}}
        animate= {{ opacity: 1, scale: 1}}
        transition={{duration: 0.4}}
        className={`font-semibold ${text.length >= maxLength * 0.9 ? "text-red-500" : text.length >= maxLength * 0.6 ? "text-yellow-500" : "text-green-500"}`}>
        {text.length} / {maxLength}
        </motion.span>

       </div>

       <motion.button
       onClick={() => setText("")}
       whileHover={{scale:1.05}}
       whileTap={{scale: 0.95}}
       className='mt-6 w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500'>
        Clear Text
       </motion.button>
      </motion.div>

    </div>
    </>
  )
}
 
export default App
