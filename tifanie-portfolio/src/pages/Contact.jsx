import Footer from "../components/Footer";
import { data } from "../data/db";

const Contact = () => {
  const { contact } = data;

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-pink-200 via-white to-pink-200 overflow-auto"
    >
      <div className="flex-grow flex flex-col items-center justify-center py-28 px-6">
        <div className="w-full max-w-5xl">
          <h1 className="text-left text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
            {contact.title}
          </h1>

          <p className="text-center text-gray-700 text-lg md:text-xl mb-16 leading-relaxed">
            {contact.description}
          </p>
          <p>&nbsp;</p>
          <p>&nbsp;</p>
          <p>&nbsp;</p>

          <div className="space-y-6 text-left pl-2 md:pl-0">
            <div className="flex items-start gap-4">
              <span className="text-xl font-extrabold text-gray-900 min-w-[180px]">
                {contact.labels.email}:
              </span>
              <a
                href={`mailto  :${contact.email}`}
                className="text-xl text-gray-800"
              >
                {contact.email}
              </a>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xl font-extrabold text-gray-900 min-w-[180px]">
                {contact.labels.campusEmail}:
              </span>
              <a
                href={`mailto:${contact.campusEmail}`}
                className="text-xl text-gray-800 break-all"
              >
                {contact.campusEmail}
              </a>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xl font-extrabold text-gray-900 min-w-[180px]">
                {contact.labels.github}:
              </span>
              <a
                href={`https://${contact.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl text-gray-800 break-all"
              >
                {contact.github}
              </a>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xl font-extrabold text-gray-900 min-w-[180px]">
                {contact.labels.instagram}:
              </span>
              <a
                href={`https://instagram.com/${contact.instagram.replace(
                  "@",
                  ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl text-gray-800"
              >
                {contact.instagram}
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default Contact;
