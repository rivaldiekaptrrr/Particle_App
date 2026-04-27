import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Reasons = ({ data }) => {
    return (
        <section className="py-20 relative z-10">
            <h2 className="text-4xl md:text-5xl text-center mb-16 text-primary font-heading">Why I Love You</h2>

            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {data.reasons.map((reason, index) => (
                    <Card key={index} index={index} reason={reason} />
                ))}
            </div>
        </section>
    );
};

const Card = ({ index, reason }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="h-64 perspective"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-500"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
            >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-pink-900 to-dark border border-pink-500/30 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-6xl font-heading text-pink-500/50">#{index + 1}</span>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden bg-pink-100 rounded-xl flex items-center justify-center p-6 text-center transform rotate-y-180 shadow-xl">
                    <p className="text-gray-800 font-bold">{reason}</p>
                </div>
            </motion.div>
        </div>
    )
}

export default Reasons;
