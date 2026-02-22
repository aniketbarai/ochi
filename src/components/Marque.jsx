import { motion } from 'framer-motion'
import React from 'react'

const Marque = () => {
    return (
        <div data-scroll data-scroll-speed="0.2" className='w-full rounded-tl-3xl rounded-tr-3xl py-10 bg-[#004d43]'>
            <div className='text border-t-2 border-b-2 border-zinc-300 flex items-center overflow-hidden whitespace-nowrap py-10'>
                <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{
                    ease: "linear", repeat: Infinity, duration: 5
                }} className='text-[24vw] leading-none font-["Founders Grotesk"] uppercase -mt-12 -mb-10 tracking-tighter font-bold pr-[5vw]'>We are ochi</motion.h1>
                <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{
                    ease: "linear", repeat: Infinity, duration: 5
                }} className='text-[24vw] leading-none font-["Founders Grotesk"] uppercase -mt-12 -mb-10 tracking-tighter font-bold pr-[5vw]'>We are ochi</motion.h1>
                <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{
                    ease: "linear", repeat: Infinity, duration: 5
                }} className='text-[24vw] leading-none font-["Founders Grotesk"] uppercase -mt-12 -mb-10 tracking-tighter font-bold pr-[5vw]'>We are ochi</motion.h1>
            </div >
        </div >
    )
}

export default Marque
