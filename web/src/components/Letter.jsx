import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, X } from 'lucide-react';

const Letter = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="py-32 relative z-10 flex flex-col items-center justify-center min-h-[60vh]">
            <div className="relative">
                <AnimatePresence>
                    {!isOpen ? (
                        <motion.div
                            initial={{ scale: 0.8, rotate: -5 }}
                            whileHover={{ scale: 1, rotate: 0 }}
                            key="envelope"
                            onClick={() => setIsOpen(true)}
                            className="cursor-pointer bg-[#e0c097] w-64 h-40 rounded-lg shadow-2xl flex items-center justify-center border-b-4 border-r-4 border-[#c5a075] relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-full border-[20px] border-t-[#d4b48c] border-x-[#d4b48c] border-b-transparent origin-top transform scale-y-[-1] translate-y-full opacity-50"></div>
                            <Mail size={48} className="text-[#8c6b4a]" />
                            <span className="absolute bottom-4 font-heading text-[#8c6b4a]">Click to Open</span>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="letter"
                            initial={{ opacity: 0, scale: 0.5, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className="bg-[#fffdf7] text-gray-800 p-8 rounded shadow-2xl max-w-lg w-full relative"
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                            >
                                <X size={20} />
                            </button>

                            <h3 className="font-heading text-3xl mb-4 text-center text-accent">My Dearest Love,</h3>
                            <p className="font-body leading-loose text-sm md:text-base">
                                Aku hanya ingin mengucapkan terima kasih karena telah hadir dalam hidupku.
                                Setiap hari bersamamu adalah petualangan baru yang tidak ingin aku lewatkan.
                                Kamu adalah alasan aku tersenyum, alasan aku berjuang, dan alasan aku percaya pada cinta.
                                <br /><br />
                                Aku berjanji untuk selalu ada, mendengarkan ceritamu, dan memegang tanganmu melalui segalanya.
                                I love you, more than words can say.
                            </p>
                            <div className="mt-8 text-right font-heading text-xl">
                                - Yours Forever
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Letter;
