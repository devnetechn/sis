import { FaCalendarAlt, FaArrowRight } from "react-icons/fa";

const news = [
  {
    img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&q=80",
    date: "February 20, 2026",
    title: "SIS Students Excel at National Science Olympiad",
    excerpt:
      "Our Junior and Senior High students brought home 5 gold medals and 3 silver medals at the National Science Olympiad held in Manila.",
  },
  {
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&q=80",
    date: "February 10, 2026",
    title: "Enrollment Now Open for Academic Year 2026-2027",
    excerpt:
      "Stratford International School is now accepting applications for the upcoming academic year. Early bird discounts available.",
  },
  {
    img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&q=80",
    date: "January 28, 2026",
    title: "New STEM Laboratory Building Inaugurated",
    excerpt:
      "The state-of-the-art STEM laboratory building was officially opened, featuring advanced equipment for robotics, biology, and chemistry.",
  },
];

export default function News() {
  return (
    <section id="news" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
            Latest Updates
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
            News & <span className="text-primary">Announcements</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {news.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <FaCalendarAlt />
                  {item.date}
                </div>
                <h3 className="font-bold text-dark text-lg mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {item.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:text-secondary transition-colors"
                >
                  Read More <FaArrowRight size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
