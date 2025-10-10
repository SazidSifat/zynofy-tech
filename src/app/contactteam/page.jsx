"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Button } from "../../Components/ui/button";
import { Input } from "../../Components/ui/input";
import { Textarea } from "../../Components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../Components/ui/select";

const services = [
    "Digital Marketing",
    "Web Development",
    "Web Design",
    "SEO Service",
    "Facebook Marketing",
    "Paid Ads",
];

export default function ConsultPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log("Form Data:", data);
        alert("Consultation request submitted successfully!");
    };

    return (
        <section className="bg-background py-16">
            <div className="container mx-auto px-6 md:px-10 flex flex-col md:flex-row gap-12">
                {/* Left Side */}
                <motion.div
                    className="flex-1 text-foreground"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                        Consult With Our Team
                    </h1>
                    <p className="mb-6 text-secondary">
                        Have a project in mind or want a detailed consultation? Fill out the
                        form with your requirements and our team will get back to you with a
                        tailored solution.
                    </p>
                    <div className="space-y-3">
                        <p>
                            <strong>Email:</strong> zynofytech@gmail.com
                        </p>
                        <p>
                            <strong>Phone:</strong> +880 1306 561 699
                        </p>
                        <p>
                            <strong>Address:</strong> Rajshahi, Bangladesh
                        </p>
                    </div>
                </motion.div>

                {/* Right Side Form */}
                <motion.div
                    className="flex-1 bg-card p-8 md:p-12 rounded-2xl shadow-lg text-foreground"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {/* Full Name */}
                        <div className="flex flex-col">
                            <Input
                                placeholder="Full Name"
                                {...register("name", { required: "Full Name is required" })}
                                className={`bg-input/20 border-border focus:border-primary focus:ring-primary text-foreground ${errors.name ? "border-destructive" : ""
                                    }`}
                            />
                            {errors.name && (
                                <span className="text-destructive text-sm mt-1">
                                    {errors.name.message}
                                </span>
                            )}
                        </div>

                        {/* Email */}
                        <div className="flex flex-col">
                            <Input
                                placeholder="Email"
                                type="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^\S+@\S+$/i,
                                        message: "Invalid email address",
                                    },
                                })}
                                className={`bg-input/20 border-border focus:border-primary focus:ring-primary text-foreground ${errors.email ? "border-destructive" : ""
                                    }`}
                            />
                            {errors.email && (
                                <span className="text-destructive text-sm mt-1">
                                    {errors.email.message}
                                </span>
                            )}
                        </div>

                        {/* Phone */}
                        {/* Phone Number with Country Code - Single Row */}
                        <div className="flex gap-2 md:col-span-1">
                            {/* Country Code */}
                            <div className="w-1/3.5">
                                <Select {...register("countryCode", { required: true })}>
                                    <SelectTrigger className="bg-input/20 text-foreground border-border focus:border-primary focus:ring-primary w-full">
                                        <SelectValue placeholder="+880" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-background">
                                        <SelectItem value="+880">+880</SelectItem>
                                        <SelectItem value="+91">+91</SelectItem>
                                        <SelectItem value="+1">+1</SelectItem>
                                        <SelectItem value="+44">+44</SelectItem>
                                        {/* Add more codes if needed */}
                                    </SelectContent>
                                </Select>
                                {errors.countryCode && (
                                    <span className="text-destructive text-sm mt-1">
                                        Country code is required
                                    </span>
                                )}
                            </div>

                            {/* Phone Number */}
                            <div className="flex-1">
                                <Input
                                    placeholder="Phone Number"
                                    {...register("phone", { required: "Phone number is required" })}
                                    className="bg-input/20 border-border focus:border-primary focus:ring-primary text-foreground w-full"
                                />
                                {errors.phone && (
                                    <span className="text-destructive text-sm mt-1">{errors.phone.message}</span>
                                )}
                            </div>
                        </div>




                        {/* Company */}
                        <Input
                            placeholder="Company"
                            {...register("company")}
                            className="bg-input/20 border-border focus:border-primary focus:ring-primary text-foreground"
                        />

                        {/* Service Type */}
                        <div className="md:col-span-2 w-full flex flex-col">
                            <Select {...register("serviceType", { required: true })}>
                                <SelectTrigger className="bg-input/20 text-foreground border-border focus:border-primary focus:ring-primary w-full">
                                    <SelectValue placeholder="Service Type" />
                                </SelectTrigger>
                                <SelectContent className="bg-background">
                                    {services.map((service, idx) => (
                                        <SelectItem key={idx} value={service}>
                                            {service}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.serviceType && (
                                <span className="text-destructive text-sm mt-1">
                                    Service Type is required
                                </span>
                            )}
                        </div>

                        {/* Project Description */}
                        <Textarea
                            placeholder="Project Description"
                            rows={5}
                            {...register("projectDescription")}
                            className="bg-input/20 border-border focus:border-primary focus:ring-primary text-foreground md:col-span-2"
                        />

                        {/* Expected Budget */}
                        <Input
                            placeholder="Expected Budget"
                            {...register("budget")}
                            className="bg-input/20 border-border focus:border-primary focus:ring-primary text-foreground"
                        />

                        {/* Expected Timeline */}
                        <Input
                            placeholder="Expected Timeline"
                            {...register("timeline")}
                            className="bg-input/20 border-border focus:border-primary focus:ring-primary text-foreground"
                        />

                        {/* Preferred Contact Method */}
                        <div className="md:col-span-2 w-full flex flex-col">
                            <Select {...register("preferredContact", { required: true })}>
                                <SelectTrigger className="bg-input/20 text-foreground border-border focus:border-primary focus:ring-primary w-full">
                                    <SelectValue placeholder="Preferred Contact Method" />
                                </SelectTrigger>

                                <SelectContent className="bg-background">
                                    <SelectItem value="Email">Email</SelectItem>
                                    <SelectItem value="Phone">Phone</SelectItem>
                                </SelectContent>

                            </Select>
                            {errors.preferredContact && (
                                <span className="text-destructive text-sm mt-1">
                                    Preferred Contact Method is required
                                </span>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="md:col-span-2 text-center mt-4">
                            <Button className="bg-accent text-primary-foreground hover:bg-accent/90 px-10 py-3 text-lg">
                                Submit Consultation Request
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
