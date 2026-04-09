import { FaInstagram, FaFacebook, FaTwitter, FaPinterest } from "react-icons/fa"
import {motion} from 'motion/react'

function Footer() {
  return (
    <div className='bg-linear-to-br from-[#2a0e0e] to-[#452222] h-120 w-full'>
        <div className='flex flex-row gap-50 justify-center top-30 relative text-2xl font-semibold text-white'>
            <h1 className="cursor-default">Merchandise 
               <div className="font-light text-lg mt-4 space-y-1"> 
                <p className="cursor-pointer hover:underline">T-shirt</p>
                <p className="cursor-pointer hover:underline">Caps</p>
                <p className="cursor-pointer hover:underline">Masks</p>
                </div>
            
            </h1>
            <h1 className="cursor-default">Franchise
                <div className="font-light text-lg mt-4 space-y-1 ">
                <p className="cursor-pointer hover:underline">Coffee Outlet</p>
                <p className="cursor-pointer hover:underline">Coffee Vending Machine</p>
                <p className="cursor-pointer hover:underline">Contact Us</p>
                </div>
            </h1>
            <h1 className="cursor-default">About Us
                <div className="font-light text-lg mt-4 space-y-1 ">
                <p  className="cursor-pointer hover:underline">Promotion</p>
                <p className="cursor-pointer hover:underline">Customer Care</p>
                <p className="cursor-pointer hover:underline">Legel Information</p>
                <p className="cursor-pointer hover:underline">Achievement</p>
                <p className="cursor-pointer hover:underline">Careers</p>
                </div>
            </h1>
            <h1 className="">Follow Us
                <div className="flex gap-5 mt-5 ">
                <motion.a whileHover={{ scale: 1.5 }} href="https://www.instagram.com" target="_blank"><FaInstagram/></motion.a>
                <motion.a whileHover={{ scale: 1.5 }} href="https://www.facebook.com" target="_blank"><FaFacebook/></motion.a>
                <motion.a whileHover={{ scale: 1.5 }} href="https://www.twitter.com" target="_blank"><FaTwitter/></motion.a>
                <motion.a whileHover={{ scale: 1.5 }} href="https://www.pintrest.com" target="_blank"><FaPinterest/></motion.a>
</div>
            </h1>
        </div>

    </div>
  )
}

export default Footer