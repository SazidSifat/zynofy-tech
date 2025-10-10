"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../../Components/ui/button";
import { services } from "../../data/service"
import Link from "next/link";

export default function ServicesPage() {
    return (
        <main className="bg-white text-gray-800">
            {/* ===== Banner ===== */}
            <section className="bg-primary text-primary-foreground py-20 text-center">
                <div className="container mx-auto px-6">
                    <motion.h1
                        className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        Our Services
                    </motion.h1>
                    <motion.p
                        className="max-w-2xl mx-auto text-lg text-primary-foreground/90"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        Innovative digital solutions designed to elevate your business.
                    </motion.p>
                </div>
            </section>

            {/* ===== Service Cards ===== */}
            <section className="container mx-auto px-6 py-16">
                <motion.h2
                    className="text-3xl font-bold text-primary text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    What We Offer
                </motion.h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-xl transition
                         group hover:bg-primary"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className="mb-4 text-primary group-hover:text-primary-foreground">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-foreground">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 group-hover:text-primary-foreground/90">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ===== Consult CTA ===== */}
            <section className="bg-primary text-primary-foreground py-16 text-center">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold mb-6"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Interested in Our Services?
                </motion.h2>
                <p className="max-w-xl mx-auto mb-6 text-primary-foreground/90">
                    Consult with our team to discuss custom solutions tailored to your
                    business needs.
                </p>
                <Link href='/contactteam'>
                    <Button
                        size="lg"
                        className="bg-white text-primary hover:bg-gray-100 font-semibold"
                    >
                        Consult with Team
                    </Button></Link>
            </section>
        </main>
    );
}
