"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  FaChild,
  FaBook,
  FaFlask,
  FaGraduationCap,
  FaUniversity,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";

const programs = [
  {
    icon: FaChild,
    title: "Preschool",
    desc: "A nurturing environment where young learners explore, play, and build foundational skills for lifelong learning.",
    color: "bg-blue-50",
  },
  {
    icon: FaBook,
    title: "Elementary",
    desc: "A well-rounded curriculum that builds strong academic fundamentals while fostering creativity and critical thinking.",
    color: "bg-green-50",
  },
  {
    icon: FaFlask,
    title: "Junior High School",
    desc: "Preparing students for senior high with advanced academics, leadership opportunities, and career exploration.",
    color: "bg-yellow-50",
  },
  {
    icon: FaGraduationCap,
    title: "Senior High School",
    desc: "Comprehensive Senior High School program with academic and technical-vocational tracks to prepare students for college and careers.",
    color: "bg-purple-50",
  },
  {
    icon: FaUniversity,
    title: "College",
    desc: "Degree and associate programs in Education, IT, Criminology, Psychology, Business Administration, Hospitality, Tourism, and more.",
    color: "bg-red-50",
    degreePrograms: [
      "Bachelor of Elementary Education",
      "Bachelor of Secondary Education — Major in English",
      "Bachelor of Secondary Education — Major in Mathematics",
      "Bachelor of Secondary Education — Major in Filipino",
      "Bachelor of Secondary Education — Major in Science",
      "Bachelor of Physical Education",
      "Bachelor of Technical-Vocational Teacher Education",
      "Bachelor of Science in Information Technology",
      "Bachelor of Science in Criminology",
      "Bachelor of Science in Psychology",
      "Bachelor of Science in Social Work",
      "Bachelor of Science in Midwifery",
      "Bachelor of Science in Business Administration — Major in Marketing Management",
      "Bachelor of Science in Business Administration — Major in Financial Management",
      "Bachelor of Science in Business Administration — Major in Human Resource Development Management",
      "Bachelor of Science in Office Administration",
      "Bachelor of Science in Hospitality Management",
      "Bachelor of Science in Tourism Management",
    ],
    associatePrograms: [
      "Associate in Computer Technology",
    ],
  },
];

export default function Programs() {
  const [showCollege, setShowCollege] = useState(false);
  const college = programs.find((p) => p.title === "College");

  return (
    <>
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
              Academic Programs
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
              Programs We <span className="text-primary">Offer</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              We offer comprehensive and innovative educational programs, to
              develop potential and skills.
            </p>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {programs.map((prog) => (
              <SwiperSlide key={prog.title}>
                <div
                  className={`${prog.color} rounded-xl p-8 h-full border border-gray-100 hover:shadow-lg transition-shadow`}
                >
                  <prog.icon className="text-primary text-4xl mb-4" />
                  <h3 className="text-xl font-bold text-dark mb-3">
                    {prog.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {prog.desc}
                  </p>
                  {prog.degreePrograms ? (
                    <button
                      onClick={() => setShowCollege(true)}
                      className="inline-flex items-center gap-2 mt-4 text-primary font-semibold text-sm hover:text-secondary transition-colors"
                    >
                      View All Programs <FaChevronDown size={12} />
                    </button>
                  ) : (
                    <a
                      href="#"
                      className="inline-block mt-4 text-primary font-semibold text-sm hover:text-secondary transition-colors"
                    >
                      Learn More &rarr;
                    </a>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* College Programs Modal */}
      {showCollege && college && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setShowCollege(false)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-primary text-white p-6 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FaUniversity className="text-secondary text-2xl" />
                <h2 className="text-xl font-bold">College Programs</h2>
              </div>
              <button
                onClick={() => setShowCollege(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-dark text-lg mb-4 border-b pb-2">
                Degree Programs
              </h3>
              <ul className="space-y-2 mb-8">
                {college.degreePrograms.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-gray-700 text-sm"
                  >
                    <FaGraduationCap className="text-primary mt-0.5 flex-shrink-0" size={12} />
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="font-bold text-dark text-lg mb-4 border-b pb-2">
                Associate Programs (2-Year Course)
              </h3>
              <ul className="space-y-2">
                {college.associatePrograms.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-gray-700 text-sm"
                  >
                    <FaGraduationCap className="text-primary mt-0.5 flex-shrink-0" size={12} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
