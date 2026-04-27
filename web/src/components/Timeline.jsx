import React from 'react';
import { motion } from 'framer-motion';

const Timeline = ({ data }) => {
    return (
        <section className="py-20 relative z-10">
            <h2 className="text-4xl md:text-5xl text-center mb-16 text-primary font-heading">Our Journey</h2>

            <div className="max-w-4xl mx-auto px-4 relative">
                {/* Vertical Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-pink-500/30" />

                {data.journey.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className={`flex items-center justify-between mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                    >
                        <div className="w-5/12 text-right px-4">
                            {index % 2 === 0 && (
                                <>
                                    <h3 className="text-xl font-bold text-pink-200">{item.title}</h3>
                                    <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                                </>
                            )}
                            {index % 2 !== 0 && (
                                <span className="text-accent font-mono text-sm">{item.date}</span>
                            )}
                        </div>

                        <div className="z-10 bg-dark border-4 border-pink-500 rounded-full w-4 h-4" />

                        <div className="w-5/12 text-left px-4">
                            {index % 2 !== 0 && (
                                <>
                                    <h3 className="text-xl font-bold text-pink-200">{item.title}</h3>
                                    <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                                </>
                            )}
                            {index % 2 === 0 && (
                                <span className="text-accent font-mono text-sm">{item.date}</span>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Timeline;
