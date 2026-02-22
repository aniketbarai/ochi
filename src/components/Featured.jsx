import { motion, useAnimation } from "framer-motion";
import React from "react";

const Featured = () => {
    const cards = [useAnimation(), useAnimation()];

    const handleHover = (index) => {
        cards[index].start({
            y: "0%",
        });
    };

    const handleHoverEnd = (index) => {
        cards[index].start({
            y: "100%",
        });
    };

    return (
        <div className="w-full py-18">
            <div className="w-full px-18 border-b-[1px] border-zinc-700 pb-10">
                <h1 className='text-5xl font-["Neue_Montreal"] font-light tracking-tight'>
                    Featured projects
                </h1>
            </div>

            <div className="px-18">
                <div className="cards w-full flex gap-8 mt-10">

                    {/* CARD 1 */}
                    <motion.div
                        onHoverStart={() => handleHover(0)}
                        onHoverEnd={() => handleHoverEnd(0)}
                        className="cardContainer w-1/2 h-[80vh] relative"
                    >
                        <h1 className="absolute flex overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] text-8xl font-semibold tracking-tighter text-[#cdea68]">
                            {"FYDE".split("").map((item, idx) => (
                                <motion.span
                                    key={idx}
                                    initial={{ y: "100%" }}
                                    animate={cards[0]}
                                    transition={{
                                        ease: [0.22, 1.0, 0.36, 1],
                                        delay: idx * 0.05
                                    }}
                                    className="inline-block"
                                >
                                    {item}
                                </motion.span>
                            ))}
                        </h1>

                        <div className="card w-full h-full rounded-xl overflow-hidden">
                            <img
                                className="w-full h-full object-cover"
                                src="https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png"
                                alt=""
                            />
                        </div>
                    </motion.div>

                    {/* CARD 2 */}
                    <motion.div
                        onHoverStart={() => handleHover(1)}
                        onHoverEnd={() => handleHoverEnd(1)}
                        className="cardContainer relative w-1/2 h-[80vh] rounded-xl"
                    >
                        <h1 className="absolute flex overflow-hidden right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] text-8xl font-semibold tracking-tighter text-[#cdea68]">
                            {"VISE".split("").map((item, idx) => (
                                <motion.span
                                    key={idx}
                                    initial={{ y: "100%" }}
                                    animate={cards[1]}
                                    transition={{
                                        ease: [0.22, 1.0, 0.36, 1],
                                        delay: idx * 0.05
                                    }}
                                    className="inline-block"
                                >
                                    {item}
                                </motion.span>
                            ))}
                        </h1>

                        <div className="card w-full h-full rounded-xl overflow-hidden">
                            <img
                                className="w-full h-full object-cover"
                                src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png"
                                alt=""
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </div >
    );
};

export default Featured;