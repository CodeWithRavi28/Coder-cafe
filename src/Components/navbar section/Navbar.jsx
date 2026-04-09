import { motion, AnimatePresence } from 'motion/react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { useState } from 'react';

function Navbar() {
  const [sidebar, setsidebar] = useState(false)
  const MotionFacbook = motion(FaFacebook);
  const MotionInstagram = motion(FaInstagram);
  const MotionTwitter = motion(FaTwitter);
  return (
    <nav className=' absolute w-full px-50 pt-10 '>
      <motion.div className='container'
        initial={{ opacity: 0, y: -20, }}
        animate={{ opacity: 1, y: 5 }}
        transition={{
          duration: 0.1,
          type: "spring",
          delay: 0.5,
          stiffness: 200,
          damping: 7,
        }}
      >
        {/* {Logo section} */}
        <div className=' flex justify-between items-center'>
          <h1 className='text-orange-400 text-2xl font-semibold'>CODERS <span className='text-white'>CAFE.</span></h1>
          {/* {hamburger menu} */}
          <motion.div
            
            onClick={() => setsidebar(!sidebar)}
            className='Hamburgermenu gap-1 flex flex-col cursor-pointer '
          >
            <div className='bg-white w-7 h-1'></div>
            <div className='bg-white w-7 h-1'></div>
            <div className='bg-white w-7 h-1'></div>

          </motion.div>
        </div>
      </motion.div>
      {/* {hamburger menu section} */}
      <AnimatePresence>
        {sidebar && (
          <motion.div
            key="sidebar"
            initial={{ x: 160, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 160, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            className='bg-yellow-600 w-35 h-[60rem] absolute right-0 top-0'
          >
            {/* {line inside menu} */}
            <div className='w-full h-full absolute flex flex-col gap-5 justify-center items-center'>
              <div className='bg-black w-[0.1px] h-30'></div>
              {/* {icon section} */}
              <MotionFacbook whileHover={{ scale: 1.2 }} className='w-10 h-10 cursor-pointer' />
              <MotionInstagram whileHover={{ scale: 1.2 }} className='w-10 h-10 cursor-pointer' />
              <MotionTwitter whileHover={{ scale: 1.2 }} className='w-10 h-10 cursor-pointer' />
              <div className='bg-black w-[0.1px] h-30 '></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  )
}

export default Navbar