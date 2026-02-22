import React from 'react'

const Card = () => {
    return (
        <div className='w-full h-screen bg-zinc-900 flex gap-5 px-18 items-center'>
            <div className="cardcontainer h-[55vh] w-1/2">
                <div className="relative card w-full h-full rounded-xl bg-[#004d43] flex items-center justify-center">
                    <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
                    <button className='absolute left-10 bottom-10 px-5 py-2 border-1 rounded-full border-zinc-100'>&copy;2019-26</button>
                </div>
            </div>
            <div className="cardcontainer w-1/2 flex gap-5 h-[55vh]">
                <div className="card relative flex items-center justify-center w-full h-full rounded-xl bg-[#12211f]">
                    <img className='w-24' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
                    <button className='absolute left-5 bottom-10 px-5 py-2 border-1 rounded-full border-zinc-100 uppercase text-sm'>Rating 5.0 on clutch</button>
                </div>
                <div className="card relative flex items-center justify-center w-full h-full bg-[#10332e] rounded-xl">
                    <img className='w-28' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
                    <button className='absolute left-5 bottom-10 px-3 py-2 border-1 rounded-full border-zinc-100 uppercase text-sm'>Buisness bootcamp Alunini</button>
                </div>
            </div>
        </div>
    )
}

export default Card
