import Header from "../inc/Header";
import Footer from "../inc/Footer";
import CurvedLoop from "../../components/CurvedLoop";
import TextType from "../../components/TextType";
import { Link } from "react-router-dom";
import PressGilrsImg from "../images/press/42-state-match-girls.jpg";
import StarBorder from "../../components/StarBorder";

function Home() {
  return (
    <>
      <Header />

      <div className="banner relative block mt-24 bg-contain h-48 sm:h-[720px] sm:mt-28 sm:bg-cover">
        <div className="relative justify-between items-center h-full flex-col hidden sm:flex sm:flex-row">
          <div className="w-1/2 hidden md:block"></div>
          <div className="flex flex-col md:w-1/2">
            <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-3xl ">
              Tiruchirappalli  District Silambatta Kazhgam
            </h1>
            <TextType
              text={["Learn", "Pratice", "Grow"]}
              className="worksans text-white text-4xl font-semibold mt-6 uppercase ml-2"
              typingSpeed={250}
              pauseDuration={2000}
              showCursor={true}
              cursorCharacter="_"
              loop={true}
            />
            <h2 className="worksans text-3xl font-extrabold mt-4">
              Where <span className="gold_text">Champions</span> are made
            </h2>
          </div>
        </div>
      </div>

      <div className="mobile flex flex-col w-full p-4 pb-0 items-center justify-center text-center bg-white sm:hidden">
        <h1 className="text-black text-2xl font-extrabold uppercase sm:text-5xl pb-4">
          Tiruchirappalli  District Silambatta Kazhgam
        </h1>
        <h2 className="worksans text-black text-xl sm:text-3xl font-extrabold">
          Where <span className="gold_text">Champions</span> are made
        </h2>
      </div>

      <CurvedLoop
        marqueeText="The stick moves, but the spirit leads."
        speed={2}
        curveAmount={75}
        direction="right"
        interactive={true}
      />

      <div className="flex flex-col items-center justify-center gap-5 w-full px-5 mb-5 md:p-10 md:px-20 md:gap-10 md:flex-row lg:pb-10 lg:pt-0 lg:px-20 lg:gap-10 lg:flex-row">
        <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-3/4"></div>
        <div className="w-full text-center md:w-1/2 md:text-left">
          <h3 className="text-4xl font-bold text-blue-950 pb-4">Our Mission</h3>
          <p className="font-medium text-blue-950 text-justify">
            Our mission is to preserve, promote, and develop the traditional
            martial art of Silambam while nurturing discipline, courage,
            fitness, and sportsmanship among the younger generation. We strive
            to provide quality training, encourage talent, organize district and
            state-level competitions, and create opportunities for athletes to
            excel at national and international levels. Through dedicated
            coaching, fair competition, and cultural awareness, we aim to uphold
            the heritage of Silambam and establish Tiruchirappalli District as a
            leading center for Silambam excellence. If you want, I can also
            create Vision, About Us, and Objectives content for your Silambam
            website in the same professional style.
          </p>
        </div>
      </div>

      <div className="w-full bg-gray-100 p-4 py-8 lg:p-4 lg:py-2 md:p-8 ">
        <h3 className="text-4xl font-bold text-blue-950 text-center py-8">
          Our Achievements
        </h3>
        <h4 className="worksans text-2xl font-bold text-blue-950 text-center pb-2">
          National Success. Proven Results
        </h4>
        <p className=" text-blue-950 font-medium w-full text-center mb-8 md:px-50">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
        <div className="w-full flex justify-center flex-col px-2 flex-wrap lg:px-4 lg:mt-10 md:gap-4 md:px-2 md:mt-5 md:flex-row ">
          <div className="bg-linear-to-b from-white-500 to-blue-900 w-full flex items-end h-96 md:w-72 lg:w-[23%]">
            <div className="flex items-center flex-col justify-center p-4">
              <h4 className="text-xl font-bold text-white">Title</h4>
              <p className="text-bsae font-medium text-center text-white">
                Lorem Ipsum is simply dummy text of the printing
              </p>
            </div>
          </div>
          <div className="bg-linear-to-b from-white-500 to-blue-900 w-full flex items-end h-96 md:w-72 lg:w-[23%] ">
            <div className="flex items-center flex-col justify-center p-4">
              <h4 className="text-xl font-bold text-white">Title</h4>
              <p className="text-bsae font-medium text-center text-white">
                Lorem Ipsum is simply dummy text of the printing
              </p>
            </div>
          </div>
          <div className="bg-linear-to-b from-white-500 to-blue-900 w-full flex items-end h-96 md:w-72 lg:w-[23%]">
            <div className="flex items-center flex-col justify-center p-4">
              <h4 className="text-xl font-bold text-white">Title</h4>
              <p className="text-bsae font-medium text-center text-white">
                Lorem Ipsum is simply dummy text of the printing
              </p>
            </div>
          </div>
          <div className="bg-linear-to-b from-white-500 to-blue-900 w-full flex items-end h-96 md:w-72 lg:w-[23%]">
            <div className="flex items-center flex-col justify-center p-4">
              <h4 className="text-xl font-bold text-white">Title</h4>
              <p className="text-bsae font-medium text-center text-white">
                Lorem Ipsum is simply dummy text of the printing
              </p>
            </div>
          </div>
        </div>
        <div className="mr-auto ml-auto w-full text-center my-8">          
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
              Join Us
            </StarBorder>
        </div>
      </div>

      <div className="realtive h-full w-full bg-linear-to-t from-white-500 to-blue-900 lg:h-96 px-10 pt-20 mb-30">
        <h3 className="text-4xl font-bold text-white pb-4 text-center">
          About Us
        </h3>
        <h4 className="worksans text-2xl text-white font-bold text-center pb-2">
          Building Opportunity, Developing Champions
        </h4>
        <p className=" text-blue-950 font-medium w-full text-center pb-4 sm:px-0 md:px-10 lg:px-50">
          Established in 1981, the Tiruchirappalli District Silambam Association
          (TDSA) has been a is the official district governing body dedicated
          to, he promotion, development, and preservation of Silambam, one of
          India's oldest traditional martial arts. For over four decades, the
          association has played a pivotal role in nurturing athletes,
          supporting affiliated clubs, organizing championships, and upholding
          the rich cultural heritage of Silambam throughout the district. The
          association was founded under the leadership of the late Dr. Madhan
          Kumar, who served as its inaugural Secretary and laid a strong
          foundation for the organization's growth. His vision was carried
          forward by Mahaguru M. Vittar Kuzhandairaj, whose exemplary leadership
          elevated the association's stature. During his tenure, Tiruchirappalli
          achieved the distinction of hosting the prestigious World Silambam
          Championship, a landmark event in the district's sporting history.
        </p>
        <Link
            to={"/about"}
            rel="noopener noreferrer"
            className="mr-auto ml-auto flex justify-center w-full text-center mt-8"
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
              About More
            </StarBorder>
          </Link>
      </div>

      <div className="realtive flex flex-col items-center justify-center gap-10 p-5 md:flex-row lg:p-10 lg:px-20">
        <div className="w-full sm:w-1/2">
          <h3 className="text-4xl font-bold text-blue-950 pb-4 text-center sm:text-left">
            Latest News
          </h3>
          <h4 className="worksans text-2xl text-blue-950 font-bold pb-2 text-center sm:text-left">
            State-Level Silambam Championship: Trichy Athletes Achieve a Double
            Championship Victory!
          </h4>
          <p className=" font-medium text-blue-950 text-center sm:text-left mb-10">
            The 42nd Tamil Nadu State-Level Silambam Championship – 2026,
            organized by the Tamil Nadu Silambatta Kazhagam under the advice and
            guidance of Silambam Father Dr. M. Rajendran, IAS, was held on
            November 27, 28, and 29, 2026, at Spiro Prime Public School,
            Namakkal.
          </p>
          <Link
            to={"/press"}
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full flex justify-center items-center md:justify-start mt-8"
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
              Know More
            </StarBorder>
          </Link>
        </div>
        <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 rounded-2xl sm:w-1/2">
          <img
            src={PressGilrsImg}
            alt="Press Release TDSK"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;