import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = ({ data }) => {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <section className="py-20 relative z-10 bg-black/20">
            <h2 className="text-4xl md:text-5xl text-center mb-16 text-primary font-heading">Timeless Moments</h2>

            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.gallery.map((item, index) => (
                    <motion.div
                        layoutId={index.toString()}
                        key={index}
                        className="relative group cursor-pointer overflow-hidden rounded-xl h-64 md:h-80"
                        onClick={() => setSelectedId(index)}
                    >
                        <img
                            src={item.src}
                            alt={item.caption}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <p className="text-white font-heading text-xl">{item.caption}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedId !== null && (
                    <motion.div
                        layoutId={selectedId.toString()}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                        onClick={() => setSelectedId(null)}
                    >
                        <motion.div
                            className="bg-dark p-2 rounded-xl max-w-3xl max-h-[90vh] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={data.gallery[selectedId].src}
                                alt={data.gallery[selectedId].caption}
                                className="w-full h-auto max-h-[70vh] object-contain rounded"
                            />
                            <div className="p-4 text-center">
                                <h3 className="text-2xl font-heading text-primary">{data.gallery[selectedId].caption}</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
