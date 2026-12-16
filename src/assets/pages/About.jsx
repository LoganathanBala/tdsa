import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";
import Carousel from "../../components/Carousel";
import Image1 from "../images/about-banner.png";
import Image2 from "../images/banner-image.png";
import Image3 from "../images/general-banner.png";



const items = [
  // { title: 'Open fields', description: 'Bright skies over rapeseed in full bloom.', image: '/fields.jpg' },
  // { title: 'Moonrise', description: 'The same field, quiet under a full moon.', image: '/moon.jpg' },
  // { title: 'The pier', description: 'Clear water and a long walk out.', image: '/pier.jpg' }
  {title: 'Image 1', description: 'Bright skies over rapeseed in full bloom.', image: Image1},
  {title: 'Image 2', description: 'Bright skies over rapeseed in full bloom.', image: Image2},
  {title: 'Image 3', description: 'Bright skies over rapeseed in full bloom.', image: Image3}
];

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
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center md:items-start">
          <h4 className="text-center font-bold text-4xl mb-2">Our Legacy</h4>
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
      <p className="container text-center md:text-left"> This collective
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

      

    <div className="realtive flex justify-center items-center bg-linear-to-tl from-blue-500 to-white-900 p-20 mt-20">
      <Carousel
        items={items}
        baseWidth={940}
        aspectRatio={1.6}
        effect="scale"
        indicator="bars"
        frame={false}
        arrows
        loop
        autoplay
        autoplayDelay={4000}
        pauseOnHover
        // theme="dark"
        peek={64}
        gap={16}
        radius={20}
        draggable
        round={false}
        className="w-full"
    />
    </div>

      <Footer />
    </>
  );
}

export default About;
