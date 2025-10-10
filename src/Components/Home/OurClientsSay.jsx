"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rakib Hasan",
    role: "Founder, ShopEasy BD",
    message:
      "Zynofy Tech helped us build a fast and modern eCommerce website. Our online sales increased by 40% within two months — truly impressive work!",
  },
  {
    name: "Nusrat Jahan",
    role: "Marketing Manager, GreenLeaf Organics",
    message:
      "The Zynofy Tech team understood our brand perfectly. Their creative approach and attention to detail made our digital campaigns stand out beautifully.",
  },
  {
    name: "Farhana Islam",
    role: "Co-Founder, EduSmart BD",
    message:
      "Zynofy Tech developed our e-learning platform flawlessly. The performance and UI/UX are top-notch, and our students love using it.",
  },
  {
    name: "Tanvir Rahman",
    role: "Owner, Cafe24 Rajshahi",
    message:
      "From design to deployment, everything was smooth. The Zynofy Tech team is reliable and professional — we now have a beautiful website that attracts new customers daily.",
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
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          navigation
          autoplay={3000}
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
                className="bg-white p-8 rounded-2xl  flex flex-col items-center max-w-md mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-secondary mb-6 h-[80px]">{testimonial.message}</p>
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
