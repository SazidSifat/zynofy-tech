"use client";

import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import { Button } from "../../Components/ui/button";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import "react-phone-input-2/lib/style.css";
import "aos/dist/aos.css";
import { toast } from "sonner";

export default function Contact() {
    const form = useRef();
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    useEffect(() => {
        AOS.init({ duration: 900, once: true });
    }, []);

    const sendEmail = async (data) => {

        setLoading(true);
        try {
            await emailjs.sendForm(
                "service_3qrnoxa",
                "template_hodznrj",
                form.current,
                "Sfj22uIPbwVvE5V3d"
            );
            toast.success("Email Sent Successfully")
            reset();
        } catch (error) {
            toast.error("Email Sent Failed")
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="container mx-auto px-6 md:px-10 my-16">
            {/* Heading & Description */}
            <div className="text-center mb-12" data-aos="fade-up">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--primary)]">
                    Get in Touch
                </h2>
                <p className="mt-4 text-lg text-[var(--foreground)] max-w-2xl mx-auto">
                    We’d love to hear about your project or just say hello.
                    Reach out to us and we’ll respond as soon as we can.
                </p>
            </div>

            {/* Two Column Layout */}
            <div className="flex flex-col md:flex-row bg-[var(--secondary)] rounded-2xl overflow-hidden shadow-lg">
                {/* Left: Contact Info */}
                <div
                    className="flex-1 p-8 md:p-12 bg-[var(--primary)] text-[var(--primary-foreground)]"
                    data-aos="fade-right"
                >
                    <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
                    <p className="mb-6">
                        Feel free to reach out through any of the methods below.
                    </p>

                    <div className="space-y-4">
                        <div>
                            <p className="font-medium">Address</p>
                            <p>Rajshahi, Bangladesh</p>
                        </div>
                        <div>
                            <p className="font-medium">Email</p>
                            <p>zynofytech@gmail.com</p>
                        </div>
                        <div>
                            <p className="font-medium">Phone</p>
                            <p>+880 1306 561 699</p>
                        </div>
                    </div>
                </div>

                {/* Right: Contact Form */}
                <div
                    className="flex-1 p-8 md:p-12 bg-[var(--background)] text-[var(--foreground)]"
                    data-aos="fade-left"
                >
                    <form ref={form} onSubmit={handleSubmit(sendEmail)} className="space-y-6">
                        <div>
                            <input
                                type="text"
                                placeholder="Your Name"
                                {...register("name", { required: "Name is required" })}
                                className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            />
                            {errors.user_name && (
                                <p className="text-red-500 text-sm">{errors.user_name.message}</p>
                            )}
                        </div>

                        <div>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
                                })}
                                className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            />
                            {errors.user_email && (
                                <p className="text-red-500 text-sm">{errors.user_email.message}</p>
                            )}
                        </div>

                        <div>
                            <input
                                type="text"
                                placeholder="Subject"
                                {...register("title", { required: "Subject is required" })}
                                className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            />
                            {errors.subject && (
                                <p className="text-red-500 text-sm">{errors.subject.message}</p>
                            )}
                        </div>


                        <div>
                            <textarea
                                rows={4}
                                placeholder="Write your message here..."
                                {...register("message", { required: "Message is required" })}
                                className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            ></textarea>
                            {errors.message && (
                                <p className="text-red-500 text-sm">{errors.message.message}</p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className={`bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[oklch(0.55_0.20_276)] w-full md:w-auto px-6 py-2 rounded-xl transition-colors duration-300 ${loading ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}
