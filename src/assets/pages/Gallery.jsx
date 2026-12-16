import Header from "../inc/Header";
import Footer from "../inc/Footer";
import MalaiMalarImg from "../images/press/malai-malar.jpeg";
import StateMatchNkl from "../images/press/42-state-match-img.png";
import StarBorder from "../../components/StarBorder";

function Gallery() {
  return (
    <>
      <Header />

      <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-[420px] sm:mt-28 sm:bg-cover">
        <div className="about-banner w-full "></div>
        <div className="relative min-h-[200px] flex justify-center items-center md:min-h-[400px] ">
          <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
            Photo Gallery
          </h1>
        </div>
      </div>

      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <div className="relative w-full flex flex-col gap-10">
          <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 rounded-2xl">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={MalaiMalarImg}
              alt="Gallery 1"
            />
          </div>
          <div className="w-full flex flex-col items-center justify-center md:items-start">
            <h4 className="text-center font-bold text-3xl mb-2 md:text-left">
              Press Release
            </h4>
            <p className="w-full font-medium text-center md:text-justify">
              Malai Malar Press Release about the 42nd State Level Silambattam
              Championship held in Namakkal, Tamil Nadu, India. The event was
              organized by the Tamil Nadu Silambattam Association and was guided
              by Dr. M. Rajendran IAS. The championship took place on November
              27, 28, and 29, 2026, at the Spyro Prime Public School in
              Namakkal.
            </p>
          </div>
        </div>
        <div className="relative w-full flex flex-col gap-10">
          <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 rounded-2xl">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={StateMatchNkl}
              alt="Gallery 2"
            />
          </div>
          <div className="w-full flex flex-col items-center justify-center md:items-start">
            <h4 className="text-center font-bold text-3xl mb-2 md:text-left">
              42 State Match @ Namakkal
            </h4>
            <p className="w-full font-medium text-center md:text-justify">
              State Level Silambattam Championship held in Namakkal, Tamil Nadu,
              India. The event was organized by the Tamil Nadu Silambattam
              Association and was guided by Dr. M. Rajendran IAS. The
              championship took place on November 27, 28, and 29, 2026, at the
              Spyro Prime Public School in Namakkal.
            </p>
            <a
              href="https://drive.google.com/drive/folders/1bZAqPW3GPawF7yNmW0TITKejOnGeqmMy"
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
                View More
              </StarBorder>
            </a>
          </div>
        </div>
        <div className="relative w-full flex flex-col gap-10">
          <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96"></div>
          <div className="w-full flex flex-col items-center justify-center md:items-start">
            <h4 className="text-center font-bold text-3xl mb-2">Gallery 3</h4>
            <p className="w-full font-medium text-center md:text-justify">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Gallery;