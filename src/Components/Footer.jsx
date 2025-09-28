"use client";

import React from "react";
import { Facebook, Instagram, MessageCircle } from "lucide-react"; // WhatsApp icon = MessageCircle

export default function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground mt-16">
            <div className="container mx-auto px-6 md:px-10 py-12">
                {/* Top Section */}
                <div className="flex flex-col md:flex-row md:justify-between gap-10">
                    {/* Brand / About */}
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold tracking-tight mb-3">
                            Zynofy Tech
                        </h3>
                        <p className="text-primary-foreground/90 max-w-sm">
                            Your trusted partner for full-stack web development and
                            innovative digital solutions.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="#about"
                                    className="transition-colors hover:text-accent-foreground"
                                >
                                    About
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#services"
                                    className="transition-colors hover:text-accent-foreground"
                                >
                                    Services
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#contact"
                                    className="transition-colors hover:text-accent-foreground"
                                >
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">Contact</h4>
                        <ul className="space-y-2">
                            <li className="text-primary-foreground">Rajshahi, Bangladesh</li>
                            <li className="text-primary-foreground">
                                Email: zynofytech@gmail.com
                            </li>
                            <li className="text-primary-foreground">
                                Phone: +880 1234 567 890
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-8 border-t border-border" />

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground">
                    <p>
                        &copy; {new Date().getFullYear()} Zynofy Tech. All rights reserved.
                    </p>

                    <div className="mt-3 md:mt-0 flex gap-5">
                        <a
                            href="https://www.facebook.com/profile.php?id=61578193571903"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-accent-foreground"
                            aria-label="Facebook"
                        >
                            <Facebook size={22} />
                        </a>
                        <a
                            href="https://www.instagram.com/zynofy_tech/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-accent-foreground"
                            aria-label="Instagram"
                        >
                            <Instagram size={22} />
                        </a>
                        <a
                            href="https://wa.me/8801234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-accent-foreground"
                            aria-label="WhatsApp"
                        >
                            <MessageCircle size={22} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
