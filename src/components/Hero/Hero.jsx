import React from 'react';
import { FaCapsules, FaRegSmileBeam } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section" id='hero-container'>
            <div className="hero-content">
                <motion.h1
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-title"
                >
                    Track Your Medicines Easily
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="hero-subtitle"
                >
                    Never miss a dose. Stay healthy and organized with our medicine tracker.
                </motion.p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="hero-btn"
                >
                    Get Started
                </motion.button>
                <div className="hero-icons">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2 }}
                    >
                        <FaCapsules className="icon" />
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.4 }}
                    >
                        <FaRegSmileBeam className="icon" />
                    </motion.span>
                </div>
            </div>
        </section>
    );
};

export default Hero;