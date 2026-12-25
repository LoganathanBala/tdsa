import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";
import StarBorder from "../../components/StarBorder";

function Blogs() {
  return (
    <>
      <Header />

      <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-[420px] sm:mt-28 sm:bg-cover">
        <div className="about-banner w-full "></div>
        <div className="relative min-h-[200px] flex justify-center items-center md:min-h-[400px] ">
          <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
            Latest Blogs
          </h1>
        </div>
      </div>

      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2"></div>
        <div className="w-full md:w-1/2 flex flex-col  items-center justify-center md:items-start">
          <h4 className="text-center font-bold text-3xl mb-2 md:text-left">
            The History of Tamil Nadu Silambattam Association and Its
            Contribution to My Life
          </h4>
          <p className="w-full font-medium text-center md:text-justify md:text-left">
            The Tamil Nadu Silambattam Association, established in 1980, is a
            historically significant organisation that has played an important
            role in the development, recognition and promotion of the
            traditional martial art of Silambam in Tamil Nadu.
          </p>
          <Link
            to="/blogpage"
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
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Blogs;