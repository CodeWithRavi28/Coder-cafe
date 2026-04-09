import bgImage from '../../assets/bgImage.png'
import black from '../../assets/black.png'
import Navbar from '../navbar section/Navbar'
import { motion } from 'motion/react'


function Hero() {
    
    return (
        <main style={{ backgroundImage: `url(${bgImage})` }} className='bg-cover place-items-center w-full h-240 relative '>
            <section className='min-h-[750px] w-full'>
                <div className='container' >
                    {/* {navbar elemetn} */}
                    <Navbar />
                    {/* {hero elemetn} */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center min-h-[850px]">
                        {/* {text section} */}
                        <motion.div
                            initial={{ opacity: 0, x: -100, }}
                            animate={{ opacity: 1, x: 50 }}
                            transition={{
                                duration: 0.3,
                                type: "spring",
                                delay: 0.1,
                                stiffness: 90,
                                damping: 10,
                            }}
                            className='absolute -top-[40px] right-[56rem] leading-50 opacity-50'>
                            <h1 className='text-[20vh] font-bold w-50 text-[#1a1f25] '>Blvck Tumbler</h1>
                        </motion.div>
                        <div className='text-orange-100 mt-[100px] md:mt-0 space-y-10 p-4'>
                            <motion.h1
                                initial={{ opacity: 0, y: -80, }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: .1,
                                    type: 'spring',
                                    delay: 0.8,
                                    stiffness: 100,
                                    damping: 10,
                                }}
                                className='text-8xl font-bold leading-tight ml-100 '>Blvck Tumbler</motion.h1>
                            <motion.div
                                initial={{ opacity: 0, y: 100 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.3,
                                    type: "spring",
                                    delay: 1,
                                    stiffness: 100,
                                    damping: 10,
                                }}
                             className='relative -bottom-10'>
                                <div className='text-bg w-70 h-50 bg-gray-700 absolute left-70 z-9 '></div>
                                <div className='relative z-10 ml-80 mt-20 space-y-200'>
                                    <div className=' '>
                                        <h1 className=' text-3xl mb-10'>Black LifeStyle Lover</h1>
                                        <p className='text-sm leading-loose opacity-50'>For people who love a bold, modern style, the Black Tumbler is made to stand out. Its sleek matte finish and minimalist design fit perfectly into everyday life—whether you're at work, coding late at night, or relaxing with your favorite drink.</p>
                                    </div>
                                    
                                </div>
                            </motion.div>
                        </div>
                        {/* {cafee image} */}
                        <div className='relative '>
                            {/* {circle ring} */}
                            <motion.div 
                            initial={{ opacity: 0, y: 500 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.3,
                                    type: "spring",
                                    delay: 1,
                                    stiffness: 100,
                                    damping: 12,
                                }}
                                
                                className=' absolute w-50 h-50 rounded-full border-20 border-amber-500 bottom-5 left-70'></motion.div>
                            <motion.div 
                            initial={{ scale: 0 }}
                                animate={{ scale:1 }}
                                transition={{
                                    duration: 0.3,
                                    type: "spring",
                                    delay: 0.5,
                                    stiffness: 100,
                                    damping: 10,
                                }}
                            
                            
                            style={{ backgroundImage: `url(${black})` }} className='w-100 h-200 -top-80 bg-cover  z-11 absolute drop-shadow-[60px_60px_40px_black]'></motion.div>
                            {/* {text section} */}
                            <motion.div 
                             initial={{ opacity: 0, y: 100 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.3,
                                    type: "spring",
                                    delay: 1,
                                    stiffness: 100,
                                    damping: 10,
                                }}


                            className='absolute left-120 top-50 space-y-7 '>
                                <div className='bg-gray-900 w-70 h-50 z-0 absolute -top-10 left-50 '></div>
                                <h1 className='text-3xl text-orange-100 font w-40 ' >The Design</h1>
                                <p className='text-sm text-white w-101 absolute leading-loose opacity-50'>Thoughtfully crafted design that blends aesthetics with functionality, ensuring a seamless and enjoyable user experience.</p>

                            </motion.div>
                        </div>
                    </div>
                    {/* {last div} */}
                </div>
            </section>
        </main>
    )
}

export default Hero