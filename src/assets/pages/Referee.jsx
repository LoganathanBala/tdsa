import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";
import StarBorder from "../../components/StarBorder";
import StateReferees from "../pdf/TDSK-State-Referee-List.pdf";
import NationalReferee from "../pdf/TDSK-National-Referee-List.pdf";
import { Link } from "react-router-dom";

function Referee() {
  return (
    <>
      <>
        <Header />

        <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-[420px] sm:mt-28 sm:bg-cover">
          <div className="about-banner w-full "></div>
          <div className="relative min-h-[200px] flex justify-center items-center md:min-h-[400px] ">
            <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
              Referee Panel
            </h1>
          </div>
        </div>

        <div className="container flex justify-between gap-10 my-10 flex-col md:flex-row md:gap-20">
          <div className="w-full md:w-3/4 flex flex-col items-center justify-center md:items-start">
            <h4 className="text-left font-bold text-3xl mb-2">
              National Referee
            </h4>
            <p className="w-full font-medium text-center md:text-justify">
              The National Referee Panel is a distinguished group of referees
              who have demonstrated exceptional expertise and commitment to the
              sport of Silambam frome Indian Silambam Federation. These referees
              are responsible for officiating at national-level competitions,
              ensuring that matches are conducted fairly and in accordance with
              the established rules and regulations. Their role is crucial in
              maintaining the integrity of the sport and promoting a high
              standard of competition across the India.
            </p>
          </div>
          <div className="w-full md:w-1/4 flex flex-col items-center justify-center">
            <a
              href={NationalReferee}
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
                Downlaod List
              </StarBorder>
            </a>
          </div>
        </div>

        <div className="container flex justify-between gap-10 my-10 flex-col md:flex-row md:gap-20">
          <div className="w-full md:w-3/4 flex flex-col items-center justify-center md:items-start">
            <h4 className="text-left font-bold text-3xl mb-2">
              State Referee Panel
            </h4>
            <p className="w-full font-medium text-center md:text-justify">
              The State Referee Panel is a distinguished group of referees who
              have demonstrated exceptional expertise, dedication, and
              commitment to the sport of Silambam at the state level. These
              referees are entrusted with officiating in state-level
              competitions, ensuring that all matches are conducted fairly,
              impartially, and in accordance with the established rules and
              regulations. Their role is vital in upholding the integrity of the
              sport, maintaining professional officiating standards, and
              promoting the growth and excellence of Silambam across the TamilNadu.
            </p>
          </div>
          <div className="w-full md:w-1/4 flex flex-col items-center justify-center">
            <a
              href={StateReferees}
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
                Download List
              </StarBorder>
            </a>
          </div>
        </div>

        <Footer />
      </>
    </>
  );
}

export default Referee;