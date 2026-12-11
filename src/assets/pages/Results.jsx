import DotGrid from "../../components/DotGrid"
import Header from "../inc/Header";
import Footer from "../inc/Footer";
import NklStateMatch from "../pdf/42nd-Tamilnadu-Silambattam-Championship-2026-State-Match-Results.pdf";
import StateMatchNkl from "../images/press/42-state-match-img.png";

function Results() {
  return (
    <>
      <>
      <Header />

      <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-[420px] sm:mt-28 sm:bg-cover">
        <div className="about-banner w-full "></div>
        <div className="relative min-h-[200px] flex justify-center items-center md:min-h-[400px] ">
          <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
            Latest Results
          </h1>
        </div>
      </div>

      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <a
          href={NklStateMatch}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/4 rounded-2xl"
        >
          <img
            src={StateMatchNkl}
            alt="Result Release"
            className="w-full h-full object-cover rounded-2xl"
          />
        </a>
        <div className="w-full md:w-3/4 flex flex-col items-center justify-center md:items-start">
          <h4 className="text-left font-bold text-3xl mb-2">
            42nd Tamil Nadu State-Level Silambam Championship – 2026 Results
          </h4>
          <p className="w-full font-medium text-center md:text-justify">
            The 42nd Tamil Nadu State-Level Silambam Championship was successfully held on November 27, 28, 29, 2026, at Spiro Prime Public School, CMS Engineering College Campus, Namakkal, under the guidance of Dr. M. Rajendran, IAS.
          </p>
          
          <a
            href={NklStateMatch}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full text-left mt-8"
          >
            <button className="bg-sky-500 rounded-md text-white font-medium px-8 py-2 cursor-pointer transition hover:bg-blue-950">
              Download Here
            </button>
          </a>
        </div>
      </div>

      <Footer />
    </>
    </>
  );
}

export default Results;
