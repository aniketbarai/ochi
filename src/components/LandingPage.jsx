import { motion } from 'framer-motion';
import React from 'react'
import { FaArrowUpLong } from "react-icons/fa6";
const LandingPage = () => {
    return (
        <div data-scroll data-scroll-speed="-.7" className='w-full h-screen bg-zinc-900 text-white pt-1'>
            <div className="textStructure mt-36 px-18">
                {["We Create", "Eye Opening", "Presentations"].map((item, idx) => {
                    return <div className="masker">
                        <div className='w-fit flex items-center'>
                            {idx === 1 && (
                                <motion.div initial={{ width: 0 }} animate={{ width: "9vw" }} transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }} className='w-[7vw] h-[5vw] relative top-1 mr-[1vw] rounded-sm overflow-hidden'>
                                    <img className="overflow-hidden" src="https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg" alt="" />
                                </motion.div>)}
                            <h1 key={idx} className="text-[7vw] leading-[6vw] tracking-tighter font-semibold uppercase font-['Test Founders Grotesk'] font-medium">{item}
                            </h1>
                        </div>
                    </div>
                })}
            </div>
            <div className='border-t-[1px] border-zinc-700 mt-28 flex items-center justify-between py-4 px-18'>
                {["Presentation and storytelling agency", "For innovation teams and global brands"].map((item, idx) => (
                    <p id={idx} className='text-md font-light tracking-tight leading-none'>{item}</p>
                ))}
                <div className="start flex items-center gap-1">
                    <div className='uppercase px-4 py-2 border-[1px] border-zinc-700 rounded-3xl font-light text-sm'>start the project</div>
                    <div className='w-8 h-8 rounded-full border-[1px] border-zinc-700 flex items-center justify-center'>
                        <span className='rotate-[45deg]'>
                            <FaArrowUpLong />
                        </span>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default LandingPage
