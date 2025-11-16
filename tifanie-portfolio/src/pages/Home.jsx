import Footer from "../components/Footer";
import { data } from "../data/db";

const Home = () => {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-between bg-white overflow-hidden"
    >
      <div className="flex-grow flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-8 w-full py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
            <div className="flex-1 space-y-2 text-center md:text-left">
              <p className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
                Hey, I'm
              </p>
              <p>&nbsp;</p>
              <h1 className="text-6xl md:text-8xl font-extrabold text-purple-700 leading-none tracking-tight">
                TIFANIE
              </h1>
              <p className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                Kalengkian
              </p>
            </div>

            <div className="flex-1 flex justify-center md:justify-end">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden relative bg-gradient-to-b from-sky-200 to-sky-300 shadow-xl flex items-center justify-center">
                <img
                  src={data.about.homeImage}
                  alt="Tifanie Kalengkian"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default Home;
