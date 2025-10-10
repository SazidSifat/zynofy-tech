'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/project';




export default function OurProjects() {
    return (
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-6xl mx-auto px-6 text-center">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-3">
                        Our <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
                        We build impactful digital products tailored for modern businesses — from startups to enterprise solutions.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="rounded-2xl overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="relative h-52 w-full overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <CardHeader className="text-left pt-5 pb-2 px-5">
                                    <CardTitle className="text-lg font-semibold text-gray-900">
                                        {project.title}
                                    </CardTitle>
                                    <CardDescription className="text-sm h-10 overflow-hidden text-gray-600">
                                        {project.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="px-5 pb-5 text-left space-y-4">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    {/* <Link href={project.link}>
                                        <Button className="mt-2 rounded-full w-full sm:w-auto">
                                            View Details
                                        </Button>
                                    </Link> */}
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
