import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";

function Press() {
  return (
    <>
      <Header />

      <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-[420px] sm:mt-28 sm:bg-cover">
        <div className="about-banner w-full "></div>
        <div className="relative min-h-[200px] flex justify-center items-center md:min-h-[400px] ">
          <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
            Latest Press Releases
          </h1>
        </div>
      </div>

      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2"></div>
        <div className="w-full md:w-1/2 flex flex-col  items-center justify-center md:items-start">
          <h4 className="text-center font-bold text-3xl mb-2">Press Release 1</h4>
          <p className="w-full font-medium text-center md:text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>
      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2"></div>
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center md:items-start">
          <h4 className="text-center font-bold text-3xl mb-2">Press Release 2</h4>
          <p className="w-full font-medium text-center md:text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Press;

