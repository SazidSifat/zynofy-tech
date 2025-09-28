"use client";

import React from "react";
import { motion } from "framer-motion";
import { services } from "../../data/service"


export default function OurServices() {
    return (
        <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                {/* Section Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-primary mb-4">Our Services</h2>
                    <p className="text-secondary max-w-2xl mx-auto">
                        Explore our range of professional services to grow your business
                        and boost your digital presence.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            className="group bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center border border-border transition-all duration-300 hover:bg-primary hover:shadow-2xl"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className="mb-6">
                                {React.cloneElement(service.icon, {
                                    className: "text-accent group-hover:text-primary-foreground mx-auto",
                                })}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-semibold mb-4 text-primary group-hover:text-primary-foreground">
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p className="text-secondary mb-6 group-hover:text-primary-foreground transition-colors duration-300">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
