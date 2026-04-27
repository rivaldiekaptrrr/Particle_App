import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = ({ data }) => {
    return (
        <section className="h-screen flex flex-col items-center justify-center text-center relative z-10 px-4">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5 }}
            >
                <span className="text-xl md:text-2xl text-pink-200 tracking-widest uppercase mb-4 block">Happy Anniversary</span>
                <h1 className="text-6xl md:text-8xl font-heading text-primary bg-clip-text mb-6">
                    To {data.partnerName}
                </h1>
                <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
                    {data.message}
                </p>
            </motion.div>

            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 2, repeat: Infinity }}
            >
                <ChevronDown size={32} className="text-primary" />
                <span className="text-xs tracking-widest text-pink-300">SCROLL</span>
            </motion.div>
        </section>
    );
};

export default Hero;
