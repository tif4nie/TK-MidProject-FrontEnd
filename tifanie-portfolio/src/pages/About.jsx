import Footer from "../components/Footer";
import { data } from "../data/db";

const About = () => {
  const about = data.about;

  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-white flex flex-col"
    >
      <div className="flex-grow flex items-center justify-center px-10">
        <div className="max-w-4xl w-full text-gray-800 text-[1.35rem] leading-relaxed space-y-8 text-justify">
          <p>
            My full name is{" "}
            <span className="font-semibold">{about.fullName}</span>, and I was
            born on <span className="font-semibold">{about.birthDate}</span>.
          </p>

          <p>
            I am a student at{" "}
            <span className="font-semibold">{about.university}</span>, majoring
            in <span className="font-semibold">{about.major}</span>.
          </p>

          {about.description.map((text, index) => (
            <p
              key={index}
              className="leading-relaxed text-justify"
              dangerouslySetInnerHTML={{ __html: text }}
            />
          ))}
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default About;
