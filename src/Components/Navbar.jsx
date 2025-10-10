"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react"; // hamburger & close icons

const Navbar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (path) => pathname === path;

    const linkBase = "block pb-2 md:pb-1 px-2 transition-colors duration-200";
    const linkHover = "hover:text-primary hover:border-b hover:border-primary";
    const activeClasses = "text-primary border-b border-primary";

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/projects", label: "Projects" },
        { href: "/service", label: "Service" },
        { href: "/contact", label: "Contact" },
        { href: "/blog", label: "Blog" },
    ];

    return (
        <nav className="border-b bg-white">
            <div className="container mx-auto p-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/">
                    <h1 className="text-primary text-3xl font-bold">ZYNOFY TECH.</h1>
                </Link>

                {/* Desktop Nav */}
                <ul className="hidden md:flex items-center gap-6 text-lg font-medium">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={`${linkBase} ${linkHover} ${isActive(link.href) ? activeClasses : "text-gray-700"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <div className="hidden md:block">
                    <Link href="/contactteam">
                        <Button>Consult With Team</Button>
                    </Link>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden text-gray-700"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden border-t bg-white">
                    <ul className="flex flex-col items-start gap-4 p-6 text-lg font-medium">
                        {navLinks.map((link) => (
                            <li key={link.href} className="w-full">
                                <Link
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`${linkBase} ${linkHover} ${isActive(link.href) ? activeClasses : "text-gray-700"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li className="w-full">
                            <Link href="/contactteam" onClick={() => setIsOpen(false)}>
                                <Button className="w-full">Consult With Team</Button>
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
