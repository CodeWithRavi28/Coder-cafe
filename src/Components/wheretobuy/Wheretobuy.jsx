import worldmap from '../../assets/world-map.png'
import { motion } from 'motion/react'

function Wheretobuy() {
  return (
    <div className='bg-amber-500 h-180 w-full p-4 flex flex-row'>
      <motion.div
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}

        transition={{
          duration:0.5,
          
        }}


        style={{ backgroundImage: `url(${worldmap})` }} className='h-120 w-300 bg-contain bg-no-repeat mt-30 ml-20' ></motion.div>

      < motion.div
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}


        transition={{
          duration:0.5,
          
        }}





        className='input-container mt-25 w-180 '>

        <h1 className='cursor-default font-bold text-5xl '>Buy Our Product From Anywhere</h1>

        <div className='flex gap-2  mt-7 '>
          <input type="text"
            placeholder='Name'
            className='border-1 px-2 py-1 rounded-xl outline-none '
          />
          <input type="text"
            placeholder='Email'
            className='border-1 px-2 py-1 rounded-xl w-80 outline-none'
          />
        </div>
        <div className='flex gap-2  mt-7 '>
          <input type="text"
            placeholder='Country'
            className='border-1 px-2 py-1 rounded-xl w-80 outline-none'
          />
          <input type="text"
            placeholder='Pincode'
            className='border-1 px-2 py-1 rounded-xl outline-none  '
          />
        </div>
        <button className='bg-[#582828] rounded-xl w-30 h-10 mt-15 text-white font-semibold hover:bg-amber-700 cursor-pointer'>Order Now</button>
      </motion.div>
    </div>

  )
}

export default Wheretobuy