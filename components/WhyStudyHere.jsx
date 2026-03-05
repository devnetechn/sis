import {
  FaAward,
  FaBookOpen,
  FaUsers,
  FaBriefcase,
  FaHandsHelping,
  FaRunning,
  FaUniversity,
  FaMusic,
} from "react-icons/fa";

const features = [
  {
    icon: FaAward,
    title: "Accredited Programs",
    desc: "Our programs are fully recognized and accredited by the Department of Education, ensuring quality standards.",
  },
  {
    icon: FaBookOpen,
    title: "Diverse Academic Offerings",
    desc: "A wide range of academic tracks and strands to match every student's interests and career goals.",
  },
  {
    icon: FaUsers,
    title: "Holistic Learning",
    desc: "We develop the whole student — intellectually, physically, emotionally, and socially.",
  },
  {
    icon: FaBriefcase,
    title: "Industry-Aligned Curriculum",
    desc: "Curriculum designed in partnership with industry leaders to ensure real-world readiness.",
  },
  {
    icon: FaHandsHelping,
    title: "Student Support Services",
    desc: "Comprehensive guidance counseling, tutoring, and mentorship programs for every student.",
  },
  {
    icon: FaRunning,
    title: "Athletic Excellence",
    desc: "State-of-the-art sports facilities and competitive athletic programs for aspiring athletes.",
  },
  {
    icon: FaUniversity,
    title: "Established Reputation",
    desc: "Over 25 years of proven excellence in education with thousands of successful alumni worldwide.",
  },
  {
    icon: FaMusic,
    title: "Vibrant Campus Culture",
    desc: "A thriving community with clubs, organizations, events, and extracurricular activities.",
  },
];

export default function WhyStudyHere() {
  return (
    <section id="why-sis" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Why Study at <span className="text-secondary">Stratford?</span>
          </h2>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto">
            Discover what makes Stratford International School the premier choice
            for quality education.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors group"
            >
              <f.icon className="text-secondary text-3xl mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
