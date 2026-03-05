"use client";
import { FaGraduationCap, FaArrowRight } from "react-icons/fa";

const stats = [
  { num: "25+", label: "Years of Excellence" },
  { num: "3,000+", label: "Students Enrolled" },
  { num: "200+", label: "Expert Faculty" },
  { num: "95%", label: "College Acceptance" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/images/naunsa naman ni.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-primary/80 to-primary/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <FaGraduationCap className="text-secondary text-2xl" />
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
              Excellence in Education
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Nurturing Global Citizens,{" "}
            <span className="text-secondary">Inspiring Future Leaders</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-8 leading-relaxed">
            Stratford International School provides world-class education that
            empowers students to excel academically, grow personally, and make a
            difference in the world.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 bg-secondary text-dark px-8 py-3 rounded-lg font-bold text-lg hover:bg-secondary/90 transition-colors"
            >
              Apply Now <FaArrowRight />
            </a>
            <a
              href="#programs"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Our Programs
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-dark/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-white">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-secondary text-2xl font-bold">{stat.num}</div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
