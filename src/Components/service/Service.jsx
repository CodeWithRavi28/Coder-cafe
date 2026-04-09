import coffee from '../../assets/coffee1.png'
import coffee2 from '../../assets/coffee3.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useRef, useState } from 'react'
import { Autoplay } from 'swiper/modules'
import { motion } from 'motion/react'

import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules'
import Wheretobuy from '../wheretobuy/Wheretobuy'

function Service() {
    const [hovered, sethovered] = useState(false)
    const prevref = useRef(null)
    const nextref = useRef(null)
    return (
        <div className='ServiceContainer h-230 p-4 bg-amber-500 '>
            {/* {text section}*/}
            <motion.div

                initial={{ opacity: 0, y: 200 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}

                transition={{
                    duration: 0.5,

                }}

                className=' flex w-full justify-center items-center  pt-[30px] flex-col cursor-default '>
                <h1 className='w-full text-4xl font-semibold flex justify-center items-center'>Fresh and  <span className='text-white m-2'>Tasty Coffee</span></h1>
                <p className='w-150 text-sm text-center'>Creative thinkers build meaningful solutions when they collaborate openly, sharing ideas that inspire progress and help communities grow stronger together.</p>
            </motion.div>
            {/* {image section} */}
            <motion.div

                initial={{ opacity: 0, y: 200 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}

                transition={{
                    duration: 0.3,

                }}


                className=' flex justify-center  items-center max-h-[1000]'>

                <Swiper

                    effect={'coverflow'}
                    grabCursor={'true'}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    navigation={{
                        prevEl: prevref.current,
                        nextEl: nextref.current,
                    }}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 100,
                        modifier: 0,
                        slideShadows: false,
                    }}
                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevref.current;
                        swiper.params.navigation.nextEl = nextref.current;
                    }}
                    pagination={{ clickable: true }}

                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}
                    speed={800}
                    loop={true}
                    modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
                >
                    {/* {first swiper} */}
                    <SwiperSlide style={{
                        maxHeight: "2500",
                        height: "700px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"

                    }}>
                        {/* 1. Parent Wrapper Controls Hover & Layout */}
                        <motion.div
                            className="relative w-[500px] h-[600px] mt-15 flex items-center justify-center"
                            onHoverStart={() => sethovered(true)}
                            onHoverEnd={() => sethovered(false)}
                        >
                            {/* 2. Coffee Image: Moves Left (-240px) */}
                            <motion.div
                                animate={{
                                    x: hovered ? -400 : 0,
                                    rotate: hovered ? -5 : 0 // Small rotation for style
                                }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                style={{ backgroundImage: `url(${coffee2})` }}
                                className='z-20 bg-no-repeat bg-contain bg-gray-400 w-[500px] h-[600px] rounded-2xl  absolute shadow-2xl'
                            >
                                <h1 className='text-3xl w-full h-20 bottom-8 font-bold flex items-center justify-center absolute'>Black Coffee</h1>
                                <p className='absolute text-sm w-full bottom-8 flex items-center justify-center'>Black coffee energizes you with boldness and pure flavor.</p>
                            </motion.div>

                            {/* 3. Info Card: Moves Right (+240px) */}
                            <motion.div
                                initial={{ opacity: 0, x: 0 }}
                                animate={{
                                    opacity: hovered ? 1 : 0,
                                    x: hovered ? 240 : 0, // Moves out to the right

                                }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="card bg-white h-110 w-200  z-10 absolute rounded-2xl flex items-center   shadow-xl -translate-y-5 cursor-default"
                            >
                                {/* Content inside the card */}
                                <div className='bg-[#E9931A] rounded-3xl h-90 w-80 relative  left-112 flex flex-col items-center    '>
                                    <div style={{ backgroundImage: `url(${coffee2})` }} className='h-[400px] w-[350px] absolute  bg-no-repeat bg-contain '></div>
                                </div>
                                {/* {card text section} */}
                                <div className='relative flex flex-col '></div>
                                <h2 className="text-5xl font-bold top-10 left-5 absolute">Black Coffee</h2>
                                <p className="andika-regular  left-5 text-[#E9931A] absolute w-98 leading-6 text-ellipsis">Our black coffee celebrates purity and depth in every sip. Made from high-quality beans, freshly ground and brewed with precision, it delivers a bold, clean flavor without distractions. What makes ours unique is the perfect balance of strength and smoothness, offering a rich aroma and a naturally satisfying taste for those who appreciate coffee in its most authentic form.</p>

                                <h1 className='text-3xl font-semibold bottom-12 left-10 absolute'>22.00 $</h1>
                                <button className='text-2xl font-bold bottom-10 right-95 absolute bg-[#530D0D] rounded-full px-4 py-2  text-[#E9931A] cursor-pointer'>Order Now</button>

                            </motion.div>

                        </motion.div>
                    </SwiperSlide>
                    {/* {second swiper} */}

                    <SwiperSlide style={{
                        maxHeight: "2500",
                        height: "700px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}>
                        {/* 1. Parent Wrapper Controls Hover & Layout */}
                        <motion.div
                            className="relative w-[500px] h-[600px] mt-15 flex items-center justify-center"
                            onHoverStart={() => sethovered(true)}
                            onHoverEnd={() => sethovered(false)}
                        >
                            {/* 2. Coffee Image: Moves Left (-240px) */}
                            <motion.div
                                animate={{
                                    x: hovered ? -400 : 0,
                                    rotate: hovered ? -5 : 0 // Small rotation for style
                                }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                style={{ backgroundImage: `url(${coffee})` }}
                                className='z-20 bg-no-repeat bg-contain bg-gray-400 w-[500px] h-[600px] rounded-2xl  absolute shadow-2xl'
                            >
                                <h1 className='text-3xl w-full h-20 bottom-8 font-bold flex items-center justify-center absolute'>Hot Coffee</h1>
                                <p className='absolute text-sm w-full bottom-8 flex items-center justify-center'>Hot coffee comforts you with warmth and flavor.</p>
                            </motion.div>

                            {/* 3. Info Card: Moves Right (+240px) */}
                            <motion.div
                                initial={{ opacity: 0, x: 0 }}
                                animate={{
                                    opacity: hovered ? 1 : 0,
                                    x: hovered ? 240 : 0, // Moves out to the right

                                }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="card bg-white h-110 w-200  z-10 absolute rounded-2xl flex items-center   shadow-xl -translate-y-5 cursor-default"
                            >
                                {/* Content inside the card */}
                                <div className='bg-[#E9931A] rounded-3xl h-90 w-80 relative  left-112 flex flex-col items-center    '>
                                    <div style={{ backgroundImage: `url(${coffee})` }} className='h-[400px] w-[350px] absolute  bg-no-repeat bg-contain '></div>
                                </div>
                                {/* {card text section} */}
                                <div className='relative flex flex-col '></div>
                                <h2 className="text-5xl font-bold top-10 left-5 absolute">Hot Coffee</h2>
                                <p className="andika-regular  left-5 text-[#E9931A] absolute w-98 leading-6 text-ellipsis">At our coffee shop, hot coffee isn’t just a drink—it’s a crafted experience. We use carefully sourced beans, freshly ground for every cup, and brew with precision to bring out rich, balanced flavors. What sets us apart is our attention to detail, from water temperature to pour timing, creating a smooth, aromatic cup that feels comforting, consistent, and truly special every single time..</p>

                                <h1 className='text-3xl font-semibold bottom-12 left-10 absolute'>22.00 $</h1>
                                <button className='text-2xl font-bold bottom-10 right-95 absolute bg-[#530D0D] rounded-full px-4 py-2  text-[#E9931A] cursor-pointer'>Order Now</button>

                            </motion.div>

                        </motion.div>
                    </SwiperSlide>
                    {/* {Thirde swiper} */}
                    <SwiperSlide style={{
                        maxHeight: "2500",
                        height: "700px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}>
                        {/* 1. Parent Wrapper Controls Hover & Layout */}
                        <motion.div
                            className="relative w-[500px] h-[600px] mt-15 flex items-center justify-center"
                            onHoverStart={() => sethovered(true)}
                            onHoverEnd={() => sethovered(false)}
                        >
                            {/* 2. Coffee Image: Moves Left (-240px) */}
                            <motion.div
                                animate={{
                                    x: hovered ? -400 : 0,
                                    rotate: hovered ? -5 : 0 // Small rotation for style
                                }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                style={{ backgroundImage: `url(${coffee2})` }}
                                className='z-20 bg-no-repeat bg-contain bg-gray-400 w-[500px] h-[600px] rounded-2xl  absolute shadow-2xl'
                            >
                                <h1 className='text-3xl w-full h-20 bottom-8 font-bold flex items-center justify-center absolute'>Cold Coffee</h1>
                                <p className='absolute text-sm w-full bottom-8 flex items-center justify-center'>Cold coffee refreshes you with coolness and smooth flavor.</p>
                            </motion.div>

                            {/* 3. Info Card: Moves Right (+240px) */}
                            <motion.div
                                initial={{ opacity: 0, x: 0 }}
                                animate={{
                                    opacity: hovered ? 1 : 0,
                                    x: hovered ? 240 : 0, // Moves out to the right

                                }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="card bg-white h-110 w-200  z-10 absolute rounded-2xl flex items-center   shadow-xl -translate-y-5 cursor-default"
                            >
                                {/* Content inside the card */}
                                <div className='bg-[#E9931A] rounded-3xl h-90 w-80 relative  left-112 flex flex-col items-center    '>
                                    <div style={{ backgroundImage: `url(${coffee2})` }} className='h-[400px] w-[350px] absolute  bg-no-repeat bg-contain '></div>
                                </div>
                                {/* {card text section} */}
                                <div className='relative flex flex-col '></div>
                                <h2 className="text-5xl font-bold top-10 left-5 absolute">Cold Coffee</h2>
                                <p className="andika-regular  left-5 text-[#E9931A] absolute w-98 leading-6 text-ellipsis">Our cold coffee is a refreshing blend crafted to energize and delight. We use premium beans, slow-brewed for a smooth, less acidic taste, then perfectly chilled and balanced with creamy textures or bold flavors. Unlike ordinary options, our cold coffee is rich, refreshing, and consistently satisfying, making it the perfect companion for warm days or a cool, indulgent break anytime..</p>

                                <h1 className='text-3xl font-semibold bottom-12 left-10 absolute'>22.00 $</h1>
                                <button className='text-2xl font-bold bottom-10 right-95 absolute bg-[#530D0D] rounded-full px-4 py-2  text-[#E9931A] cursor-pointer'>Order Now</button>

                            </motion.div>

                        </motion.div>
                    </SwiperSlide>
                    <div className="slider-controler flex  justify-center gap-[30rem] cursor-pointer mt-10" >
                        <div ref={prevref} className="slider-btn-prev  text-white ">
                            <ion-icon name="arrow-back-outline"></ion-icon>
                        </div>
                        <div ref={nextref} className="slider-btn-next text-white ">
                            <ion-icon name="arrow-forward-outline"></ion-icon>
                        </div>
                        <div className="swiper-pagination  "  ></div>
                    </div>
                </Swiper>

            </motion.div>
        </div>
    )
}


export default Service