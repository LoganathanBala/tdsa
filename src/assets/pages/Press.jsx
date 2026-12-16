import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";
import PressImg from "../images/press/42-state-match.jpg";
import PressGilrsImg from "../images/press/42-state-match-girls.jpg";
import StarBorder from "../../components/StarBorder";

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
        <a
          href="https://www.etamilnews.com/state-level-silambattam-trichy/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2 rounded-2xl"
        >
          <img
            src={PressImg}
            alt="Press Release 1"
            className="w-full h-full object-cover rounded-2xl"
          />
        </a>
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center md:items-start">
          <h4 className="text-left font-bold text-3xl mb-2">
            State-Level Silambam Championship: Trichy Athletes Achieve a Double
            Championship Victory!
          </h4>
          <p className="w-full font-medium text-center md:text-justify">
            The 42nd Tamil Nadu State-Level Silambam Championship – 2026,
            organized by the Tamil Nadu Silambatta Kazhagam under the advice and
            guidance of Silambam Father Dr. M. Rajendran, IAS, was held on
            November 27, 28, and 29, 2026, at Spiro Prime Public School,
            Namakkal.
          </p>
          <p className="font-bold text-sm pt-2"> Thanks for e Tamil News</p>
          <a
            href="https://www.etamilnews.com/state-level-silambattam-trichy/"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full text-left mt-8"
          >
            <StarBorder
              color="#fff"
              trailColor="#fff"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={12}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse
              className="rounded-md text-white font-bold text-lg"
            >
              Read More
            </StarBorder>
          </a>
        </div>
      </div>

      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <a
          href="https://timesofpuducherry.com/42vathu-manila-silampatta-contest-44/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2 rounded-2xl"
        >
          <img
            src={PressGilrsImg}
            alt="Press Release 1"
            className="w-full h-full object-cover rounded-2xl"
          />
        </a>
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center md:items-start">
          <h4 className="text-left font-bold text-3xl mb-2">
            42nd State-Level Silambam Championship: Trichy District Athletes Win
            44 Medals and Achieve a Double Championship Victory!
          </h4>
          <p className="w-full font-medium text-center md:text-justify">
            The 42nd Tamil Nadu State-Level Silambam Championship – 2026,
            organized by the Tamil Nadu Silambatta Kazhagam under the advice and
            guidance of Silambam Father Dr. M. Rajendran, IAS, was held on
            November 27, 28, and 29, 2026, at Spiro Prime Public School,
            Namakkal.
          </p>
          <p className="font-bold text-sm pt-2">
            {" "}
            Thanks for Times of Puducherry
          </p>
          <a
            href="https://timesofpuducherry.com/42vathu-manila-silampatta-contest-44/"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full text-left mt-8"
          >
            <StarBorder
              color="#fff"
              trailColor="#fff"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={12}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse
              className="rounded-md text-white font-bold text-lg"
            >
              Read More
            </StarBorder>
          </a>
        </div>
      </div>

      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <a
          href="https://angusam.com/double-championship-record/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2 rounded-2xl"
        >
          <img
            src={PressImg}
            alt="Press Release 1"
            className="w-full h-full object-cover rounded-2xl"
          />
        </a>
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center md:items-start">
          <h4 className="text-left font-bold text-3xl mb-2">
            44 Medals Won by Trichy Athletes in Double Championship Victory!
          </h4>
          <p className="w-full font-medium text-center md:text-justify">
            Trichy District athletes achieved a remarkable feat by winning
            double championship titles at the 42nd State-Level Silambam
            Championship, securing a total of 44 medals.
          </p>
          <p className="font-bold text-sm pt-2"> Thanks for Angusam</p>
          <a
            href="https://angusam.com/double-championship-record/"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full text-left mt-8"
          >
            <StarBorder
              color="#fff"
              trailColor="#fff"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={12}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse
              className="rounded-md text-white font-bold text-lg"
            >
              Read More
            </StarBorder>
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Press;