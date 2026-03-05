import { FaMapMarkerAlt, FaClock } from "react-icons/fa";

const events = [
  {
    month: "MAR",
    day: "15",
    title: "Open House & Campus Tour",
    time: "9:00 AM - 12:00 PM",
    location: "Main Campus",
    desc: "Explore our campus, meet our faculty, and learn about our programs. All prospective students and parents are welcome.",
  },
  {
    month: "MAR",
    day: "22",
    title: "Annual Science Fair 2026",
    time: "8:00 AM - 4:00 PM",
    location: "STEM Building",
    desc: "Students showcase innovative projects in robotics, environmental science, and technology. Judges from industry will award top projects.",
  },
  {
    month: "APR",
    day: "05",
    title: "Founding Anniversary Celebration",
    time: "7:00 AM - 5:00 PM",
    location: "School Grounds",
    desc: "Join us in celebrating 25 years of academic excellence with performances, exhibits, and alumni homecoming.",
  },
  {
    month: "APR",
    day: "18",
    title: "Career Day & College Fair",
    time: "9:00 AM - 3:00 PM",
    location: "Multipurpose Hall",
    desc: "Representatives from top universities and industry professionals share insights on career paths and college admissions.",
  },
];

export default function Events() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
            Mark Your Calendar
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
            Upcoming <span className="text-primary">Events</span>
          </h2>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {events.map((e) => (
            <div
              key={e.title}
              className="flex flex-col sm:flex-row gap-4 bg-light rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              {/* Date badge */}
              <div className="flex-shrink-0 w-20 h-20 bg-primary rounded-xl flex flex-col items-center justify-center text-white">
                <span className="text-xs font-semibold uppercase">{e.month}</span>
                <span className="text-2xl font-bold">{e.day}</span>
              </div>

              {/* Details */}
              <div className="flex-1">
                <h3 className="font-bold text-dark text-lg mb-1">{e.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-2">
                  <span className="flex items-center gap-1">
                    <FaClock size={12} /> {e.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt size={12} /> {e.location}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
