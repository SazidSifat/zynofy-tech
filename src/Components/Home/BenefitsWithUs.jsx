"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Lottie from "lottie-react";
import companyImage from "../../assets/Company employees sharing thoughts and ideas.json"; // replace with your Lottie path

const benefits = [
    {
        title: "Expert Team",
        description: "Our team consists of experienced professionals delivering top-notch solutions.",
    },
    {
        title: "Innovative Solutions",
        description: "We provide cutting-edge technologies to keep your business ahead of the curve.",
    },
    {
        title: "Customer Support",
        description: "24/7 support ensuring smooth operations and client satisfaction.",
    },
    {
        title: "Affordable Pricing",
        description: "Quality solutions that fit your budget without compromising excellence.",
    },
];

export default function BenefitsWithUs() {
    return (
        <section className="bg-secondary py-16">
            <div className="container mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center gap-10 text-primary-foreground">
                {/* Left Side - Lottie Animation */}
                <motion.div
                    className="flex-1"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <Lottie animationData={companyImage} className="w-[90%]" />
                </motion.div>

                {/* Right Side - Benefits */}
                <motion.div
                    className="flex-1 space-y-6"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl font-bold text-primary-foreground mb-4">
                        Benefits With Us
                    </h2>
                    <p className="text-primary-foreground/80 max-w-xl mb-6">
                        Partner with us and experience unparalleled service and innovative digital solutions
                        designed to grow your business.
                    </p>

                    {/* Benefits List */}
                    <div className="space-y-4">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                className="flex items-start gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <CheckCircle className=" mt-1" size={24} />
                                <div>
                                    <h3 className="text-lg font-semibold text-primary-foreground">{benefit.title}</h3>
                                    <p className="text-primary-foreground/80">{benefit.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
