"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "Stratford International School gave me the foundation I needed to succeed in college and beyond. The teachers truly care about every student's growth.",
    name: "Andrea Lim",
    detail: "Class of 2022 — now at Ateneo de Manila University",
  },
  {
    quote:
      "The STEM program at SIS is exceptional. The hands-on labs and research opportunities prepared me for my engineering degree.",
    name: "Carlos Mendoza",
    detail: "Class of 2021 — now at UP Diliman, BS Computer Science",
  },
  {
    quote:
      "As a parent, I'm grateful for the safe, nurturing environment SIS provides. My children have flourished academically and personally.",
    name: "Mrs. Patricia Gutierrez",
    detail: "Parent of two SIS students",
  },
  {
    quote:
      "The diverse extracurricular programs helped me discover my passion for debate and public speaking. SIS shaped who I am today.",
    name: "Mark Anthony Torres",
    detail: "Class of 2023 — HUMSS Graduate",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            What People <span className="text-secondary">Say About Us</span>
          </h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          className="pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 h-full">
                <FaQuoteLeft className="text-secondary/40 text-3xl mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-secondary text-sm" />
                  ))}
                </div>
                <p className="text-white/85 leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-white font-bold">{t.name}</p>
                  <p className="text-white/50 text-sm">{t.detail}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
