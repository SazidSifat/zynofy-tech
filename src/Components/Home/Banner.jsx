"use client";

import React from "react";
import animation from "../../assets/Welcome.json";
import Lottie from "lottie-react";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

const Banner = () => {
    return (
        <motion.section
            className="relative min-h-[70vh] container mx-auto my-12 rounded-2xl overflow-hidden
                 bg-white flex flex-col md:flex-row items-center justify-center px-6 md:px-10 "
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* Text Content */}
            <motion.div
                className="flex-1 space-y-5 text-center md:text-left"
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
            >
                <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-primary">
                    Zynofy Tech –{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-primary">
                        Your Trusted Business & Digital <br /> Transformation Partner
                    </span>
                </h1>

                <p className="text-secondary font-medium max-w-2xl mx-auto md:mx-2">
                    At Zynofy Tech, we go beyond just being a software company. <br />
                    We are your strategic technology partner, offering full-stack web
                    development and innovative digital solutions.
                </p>

                <Link href='/contactteam'>
                    <Button
                        variant="outline"
                        className="border-accent text-accent hover:bg-accent hover:text-white transition-colors duration-300"
                    >
                        Consult With Team
                    </Button></Link>
            </motion.div>

            {/* Lottie Animation */}
            <motion.div
                className="flex-1"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
            >
                <Lottie animationData={animation} loop={true} />
            </motion.div>
        </motion.section>
    );
};

export default Banner;
