import { FaQuoteLeft } from "react-icons/fa";

export default function Welcome() {
  return (
    <section id="about" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image / placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] bg-primary/10 rounded-2xl overflow-hidden">
              <img
                src="/images/hai.jpg"
                alt="IT Secretary"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-secondary text-dark p-6 rounded-xl shadow-lg hidden md:block">
              <div className="text-3xl font-bold">25+</div>
              <div className="text-sm font-medium">Years of Excellence</div>
            </div>
          </div>

          {/* Text content */}
          <div>
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
              Welcome Message
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2 mb-6">
              A Message from Our{" "}
              <span className="text-primary">IT Secretary</span>
            </h2>

            <FaQuoteLeft className="text-secondary/30 text-4xl mb-4" />

            <p className="text-gray-600 leading-relaxed mb-4">
              Welcome to Stratford International School! For over two decades, we have
              been committed to providing an exceptional educational experience that
              prepares students for the challenges and opportunities of a rapidly
              changing world.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our dedicated faculty, innovative curriculum, and nurturing environment
              work together to develop well-rounded individuals who are academically
              excellent, socially responsible, and globally aware.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We believe that every student has unique potential, and it is our mission
              to help them discover and develop their talents to the fullest.
            </p>

            <div className="border-l-4 border-secondary pl-4">
              <p className="font-bold text-dark text-lg">Haidee S. Martizano</p>
              <p className="text-gray-500">IT Secretary</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
