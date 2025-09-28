"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO, Acme Corp",
    message:
      "Zynofy Tech transformed our digital presence. Their team is professional, responsive, and innovative.",
  },
  {
    name: "Jane Smith",
    role: "Marketing Head, XYZ Ltd",
    message:
      "Amazing experience! The solutions delivered by Zynofy Tech helped us grow our online engagement exponentially.",
  },
  {
    name: "Michael Brown",
    role: "Product Manager, TechSolutions",
    message:
      "The team provided outstanding support and delivered a top-quality product. Highly recommended!",
  },
  {
    name: "Alice Johnson",
    role: "CTO, InnovateX",
    message:
      "Excellent collaboration and results. Zynofy Tech exceeded our expectations in every way.",
  },
  {
    name: "Robert Lee",
    role: "Founder, StartUp Hub",
    message:
      "Professional, reliable, and creative. The solutions are tailored perfectly to our business needs.",
  },
];

export default function OurClientsSay() {
  return (
    <section className="bg-[#f5f7fa] py-16">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <motion.h2
          className="text-4xl font-bold text-primary mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Clients Say
        </motion.h2>
        <motion.p
          className="text-secondary max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Hear from our valued clients who have experienced our premium solutions and services.
        </motion.p>

        {/* Slider */}
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 25 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <motion.div
                className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center max-w-md mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-secondary mb-6">{testimonial.message}</p>
                <h3 className="text-xl font-semibold text-primary">
                  {testimonial.name}
                </h3>
                <span className="text-accent text-sm">{testimonial.role}</span>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
