import Footer from "../components/Footer";
import { data } from "../data/db";

const Skills = () => {
  const { skills } = data;

  const SectionHeader = () => (
    <div className="mb-16 text-center max-w-4xl mx-auto">
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mt-6 pb-2 inline-block font-medium">
        <p>&nbsp;</p>
        {skills.headerText}
      </p>
      <p>&nbsp;</p>
      <div className="mt-4 w- h-1.5 bg-purple-600 mx-auto rounded-full"></div>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
    </div>
  );

  const SkillColumn = ({ icon, title, items }) => (
    <div className="p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-md">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-purple-800">{title}</h3>
      </div>
      <ul className="list-none space-y-2 text-gray-700 text-base leading-relaxed">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-purple-500 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <p>&nbsp;</p>
            <p>&nbsp;</p>
            {item}
            <p>&nbsp;</p>
            <p>&nbsp;</p>
          </li>
        ))}
      </ul>
    </div>
  );

  const BottomColumn = ({ title, items }) => (
    <div className="p-4">
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
      <ul className="list-none space-y-2 text-gray-700 text-base leading-relaxed">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-purple-500 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section
      id="skills"
      className="h-screen flex flex-col justify-between bg-gradient-to-br from-pink-300 via-purple-50 to-white overflow-auto"
    >
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="max-w-2xl mx-auto w-full">
          <SectionHeader />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12 mb-16">
            <SkillColumn
              icon={skills.ui.icon}
              title={skills.ui.title}
              items={skills.ui.items}
            />
            <SkillColumn
              icon={skills.ux.icon}
              title={skills.ux.title}
              items={skills.ux.items}
            />
            <SkillColumn
              icon={skills.htmlcss.icon}
              title={skills.htmlcss.title}
              items={skills.htmlcss.items}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 mt-16">
            <BottomColumn
              title={skills.tools.title}
              items={skills.tools.items}
            />
            <BottomColumn
              title={skills.other.title}
              items={skills.other.items}
            />
          </div>
          <p>&nbsp;</p>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default Skills;
