import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";
import PressImg from "../images/press/42-state-match.jpg";
import PressGilrsImg from "../images/press/42-state-match-girls.jpg";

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
            மாநில சிலம்பாட்டம்: திருச்சி வீரர்கள் இரட்டைச் சாம்பியன் பட்டம்
            வென்று சாதனை!
          </h4>
          <p className="w-full font-medium text-center md:text-justify">
            தமிழ்நாடு சிலம்பாட்டக் கழகத்தின் சார்பில், சிலம்பாட்டத் தந்தை
            டாக்டர் எம். ராஜேந்திரன் ஐஏஎஸ் ஆலோசனை மற்றும் வழிகாட்டுதலின்படி,
            42-வது தமிழ்நாடு மாநில அளவிலான சிலம்பாட்ட சாம்பியன்ஷிப் போட்டி –
            2026 கடந்த நவம்பர் 27, 28 , 29 தேதிகளில் நாமக்கல் ஸ்பைரோ பிரைம்
            பப்ளிக் பள்ளியில் நடந்தது.
          </p>
          <p className="font-bold text-sm pt-2"> Thanks for e Tamil News</p>
          <a
            href="https://www.etamilnews.com/state-level-silambattam-trichy/"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full text-left mt-8"
          >
            <button className="bg-sky-500 rounded-md text-white font-medium px-8 py-2 cursor-pointer transition hover:bg-blue-950">
              Read More
            </button>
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
            42-வது மாநில சிலம்பாட்ட போட்டியில் 44 பதக்கங்கள்: திருச்சி மாவட்ட
            வீரர்கள் இரட்டைச் சாம்பியன் பட்டம் வென்று சாதனை
          </h4>
          <p className="w-full font-medium text-center md:text-justify">
            தமிழ்நாடு சிலம்பாட்டக் கழகத்தின் சார்பில், சிலம்பாட்டத் தந்தை
            டாக்டர் எம்.ராஜேந்திரன் ஐஏஎஸ் ஆலோசனை மற்றும் வழிகாட்டுதலின்படி,
            42-வது தமிழ்நாடு மாநில அளவிலான சிலம்பாட்ட சாம்பியன்ஷிப் போட்டி –
            2026 கடந்த நவம்பர் 27, 28, 29 தேதிகளில் நாமக்கல் ஸ்பைரோ பிரைம்
            பப்ளிக் பள்ளியில் நடந்தது.
          </p>
          <p className="font-bold text-sm pt-2"> Thanks for Times of Puducherry</p>
          <a
            href="https://timesofpuducherry.com/42vathu-manila-silampatta-contest-44/"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full text-left mt-8"
          >
            <button className="bg-sky-500 rounded-md text-white font-medium px-8 py-2 cursor-pointer transition hover:bg-blue-950">
              Read More
            </button>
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
            44 பதக்கங்கள் வென்று திருச்சி வீரர்கள் இரட்டைச் சாம்பியன் சாதனை!
          </h4>
          <p className="w-full font-medium text-center md:text-justify">
            42-வது மாநில சிலம்பாட்ட போட்டியில் திருச்சி மாவட்ட வீரர்கள் இரட்டைச்
            சாம்பியன் பட்டம் வென்று சாதனை மொத்தம் 44 பதக்கங்கள் பெற்றனர்.
          </p>
          <p className="font-bold text-sm pt-2"> Thanks for Angusam</p>
          <a
            href="https://angusam.com/double-championship-record/"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-auto ml-auto w-full text-left mt-8"
          >
            <button className="bg-sky-500 rounded-md text-white font-medium px-8 py-2 cursor-pointer transition hover:bg-blue-950">
              Read More
            </button>
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Press;
