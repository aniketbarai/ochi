import React from 'react'

const About = () => {
    return (
        <div data-scroll data-scroll-speed="-0.2" className='w-full p-20 bg-[#cdea68] rounded-tl-3xl rounded-tr-3xl text-black'>
            <h1 className='font-[Nueue Montreal] text-[4vw] px-18 leading-[5vw] tracking-tight'>We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.</h1>
            <div className="w-full flex gap-5 border-t-[1px] py-10 border-[#a5b868] mt-20 ">
                <div className="w-1/2">
                    <h1 className='text-4xl'>Our approach:</h1>
                    <button className='flex gap-5 items-center px-8 py-4 bg-zinc-900 mt-6 rounded-full text-white font-[Nueue Montreal]'>Read More
                        <div className='w-2 h-2 bg-zinc-100 rounded-full'>
                        </div>
                    </button>
                </div>
                <div className="w-1/2 h-[70vh] rounded-2xl overflow-hidden">
                    <img className='h-full' src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg" alt="" />
                </div>
            </div>
        </div>
    )
}

export default About
