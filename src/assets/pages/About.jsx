import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";

function About() {
  return (
    <>
      <Header />

      <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-[420px] sm:mt-28 sm:bg-cover">
        <div className="about-banner w-full "></div>
        <div className="relative min-h-[200px] flex justify-center items-center md:min-h-[400px] ">
          <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
            About TDSK
          </h1>
        </div>
      </div>

      <div className="container flex gap-10 my-10 flex-col md:flex-row">
        <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2"></div>
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center">
          <h4 className="text-center font-bold text-3xl mb-2">Our Legacy</h4>
          <p className="w-full font-medium text-center md:text-justify">
            Established in <b>1981</b>, the <b>Tiruchirappalli District Silambam Association (TDSA)</b> has been a is the official
            district governing body dedicated to, he promotion, development, and
            preservation of <b>Silambam</b>, one of India's oldest traditional
            martial arts. For over four decades, the association has played a
            pivotal role in nurturing athletes, supporting affiliated clubs,
            organizing championships, and upholding the rich cultural heritage
            of Silambam throughout the district. The association was founded
            under the leadership of the late <b>Dr. Madhan Kumar</b>, who served
            as its inaugural Secretary and laid a strong foundation for the
            organization's growth. His vision was carried forward by <b>Mahaguru M. Vittar Kuzhandairaj</b>, whose exemplary leadership
            elevated the association's stature. During his tenure,
            Tiruchirappalli achieved the distinction of hosting the prestigious <b>World Silambam Championship</b>, a landmark event in the
            district's sporting history. In <b>2005</b>, <b>Mr. M.K. Madhan Lal</b> was elected Secretary at the State
            General Body Meeting held in Rajapalayam. Under his leadership,
            Silambam academies across Tiruchirappalli were unified,
            strengthening the district's martial arts ecosystem.
          </p>
        </div>
      </div>
      <p className="container"> This collective
            effort led to the successful hosting of the <b>State Level Silambam Championship</b> at <b>BHEL, Tiruchirappalli</b> in <b>2010</b>, further reinforcing the
            district's reputation as a prominent centre for Silambam. In <b>2024</b>, <b>Mr. S. Senthil Kumar</b> was elected Secretary at
            the State General Body Meeting, ushering in a new chapter in the
            association's journey. Guided by a commitment to excellence,
            transparency, and athlete development, the association continues to
            expand opportunities for practitioners through coaching,
            competitions, technical education, and grassroots initiatives.
            Today, the Tiruchirappalli District Silambam Association remains
            steadfast in its mission to preserve the timeless legacy of Silambam
            while inspiring future generations to uphold its values of
            discipline, respect, courage, and sporting excellence.</p>

      <div className="container px-80">
        <h4 className="text-center font-bold text-3xl mt-10 mb-2">          
          Heading 4
        </h4>
        <p className="text-center font-medium mb-4">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset sheets containing Lorem Ipsum passages, and
          more recently with desktop publishing software like Aldus PageMaker
          including versions of Lorem Ipsum
        </p>
      </div>

      <div className="container mb-10">
        <h5 className="text-2xl text-center py-8">Image Silder</h5>
        <div className="flex gap-5 flex-row items-center flex-wrap md:justify-center">
          <div className="border-2 border-blue-900 rounded-2xl w-full h-40 md:w-1/4"></div>
          <div className="border-2 border-blue-900 rounded-2xl w-full h-40 md:w-1/4"></div>
          <div className="border-2 border-blue-900 rounded-2xl w-full h-40 md:w-1/4"></div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
