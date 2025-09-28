"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import about from "../../assets/unnamed.png"

// ✅ Team data in a separate object/array
const teamMembers = [
    {
        name: "Rakibul Hasan Shohan",
        role: "Digital Marketer and SEO specialist",
        img: "https://i.ibb.co.com/hF7LpBt6/468708091-122151808634068321-6087021286464666915-n.jpg",
    },
    {
        name: "Sazid Ahmed Sifat",
        role: "Lead Developer and Project manager",
        img: "https://i.ibb.co.com/N24fc0Q1/photo-2025-09-14-23-19-45.jpg",
    },
    {
        name: "Auntor Rahman",
        role: "Frontend Developer",
        img: "https://i.ibb.co.com/yFMgRMsX/528600444-1274134167488214-6748085684179662900-n.jpg",
    },

];

export default function AboutPage() {
    return (
        <main className="bg-white">
            {/* ===== Banner ===== */}
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-6 md:px-10 text-center">
                    <motion.h1
                        className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        About Zynofy Tech
                    </motion.h1>
                    <motion.p
                        className="max-w-2xl mx-auto text-lg text-primary-foreground/90"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        Your trusted partner for innovative digital solutions and full-stack
                        development. We create technology that drives growth and transformation.
                    </motion.p>
                </div>
            </section>

            {/* ===== Who We Are ===== */}
            <section className="container mx-auto px-6 md:px-10 py-16">
                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold text-primary mb-4">Who We Are</h2>
                        <p className="text-secondary leading-relaxed">
                            Zynofy Tech is a forward-thinking technology company focused on
                            delivering modern web applications, seamless user experiences, and
                            robust backend systems. Our passionate team collaborates closely
                            with clients to ensure every solution is tailor-made for success.
                        </p>
                    </motion.div>

                    <motion.div
                        className="rounded-2xl overflow-hidden shadow-lg"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Image
                            src={about}
                            alt="Who we are"
                            width={600}
                            height={400}
                            className="object-cover w-full h-full"
                        />
                    </motion.div>
                </div>
            </section>

            {/* ===== What We Do ===== */}
            <section className="bg-gray-50 py-16">
                <div className="container mx-auto px-6 md:px-10 text-center">
                    <motion.h2
                        className="text-3xl font-bold text-primary mb-6"
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        What We Do
                    </motion.h2>
                    <motion.p
                        className="max-w-3xl mx-auto text-secondary mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        We specialize in full-stack web development, digital marketing,
                        cloud integration, and scalable business solutions. Our mission is
                        to empower organizations with technology that accelerates growth and
                        streamlines operations.
                    </motion.p>
                </div>
            </section>

            {/* ===== Our Team ===== */}
            <section className="container mx-auto px-6 md:px-10 py-16">
                <motion.h2
                    className="text-3xl font-bold text-primary text-center mb-10"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Our Team
                </motion.h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {teamMembers.map((member, i) => (
                        <motion.div
                            key={member.name}
                            className="bg-white shadow-md rounded-2xl p-4 text-center hover:shadow-xl transition-shadow"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <Image
                                src={member.img}
                                alt={member.name}
                                className="rounded-full mx-auto mb-4"
                                width={150}
                                height={150}
                            />
                            <h3 className="text-xl font-semibold text-primary">
                                {member.name}
                            </h3>
                            <p className="text-secondary text-sm">{member.role}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </main>
    );
}
