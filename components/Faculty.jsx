import { FaLinkedin, FaEnvelope } from "react-icons/fa";

const faculty = [
  {
    name: "Dr. Jose Lorde Villamor",
    title: "School Director",
    credentials: "Ed.D. Educational Leadership",
    img: "/images/jose.jpg",
  },
  {
    name: "Dr. Meg Estorninos",
    title: "School Dean",
    credentials: "Doctorate Of Business Management Major in Finance",
    img: "/images/meg.jpg",
  },
  {
    name: "Ms. Angelica Dela Peña",
    title: "IT Department Head",
    credentials: "Masters of Multimedia System Development ",
    img: "/images/ange.jpg",
  },
  {
    name: "Mr. Norajed Maguid",
    title: "Professor",
    credentials: "Masters of Information Technology",
    img: "/images/tong.jpg",
  },
];

export default function Faculty() {
  return (
    <section id="faculty" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
            Our Team
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
            Meet Our <span className="text-primary">Faculty</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Our experienced and dedicated educators are committed to inspiring
            the next generation of leaders.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculty.map((f) => (
            <div
              key={f.name}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={f.img}
                  alt={f.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="font-bold text-dark text-lg">{f.name}</h3>
                <p className="text-primary font-medium text-sm">{f.title}</p>
                <p className="text-gray-400 text-xs mt-1">{f.credentials}</p>
                <div className="flex justify-center gap-3 mt-3">
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                    <FaEnvelope />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
