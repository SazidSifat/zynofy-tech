'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { projects } from '@/data/project';

export default function ProjectsPage() {
    return (
        <section className="py-20 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        Our <span className="text-primary">Projects</span>
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore our latest web development projects — designed and built with cutting-edge
                        technologies to deliver outstanding results.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="overflow-hidden border-0 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white">
                                {/* Image */}
                                <div className="relative w-full h-52 overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                {/* Content */}
                                <CardHeader className="text-left px-5 pt-6 pb-2">
                                    <CardTitle className="text-lg font-semibold text-gray-900">
                                        {project.title}
                                    </CardTitle>
                                    <CardDescription className="text-gray-600 h-10 overflow-hidden text-sm mt-1">
                                        {project.description}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="px-5 pb-6 text-left">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-medium bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    {/* <Link href={project.link}>
                                        <Button className="w-full rounded-full text-sm font-medium">
                                            View Project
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
