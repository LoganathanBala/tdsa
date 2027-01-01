import DotGrid from "../../components/DotGrid";
import Header from "../inc/Header";
import Footer from "../inc/Footer";
import userImg from "../images/user.png";
// import Loganathan from "../images/tamilvel-master.png";
import ShinyText from "../../components/ShinyText";
import President from "../images/board/vijay.png";
import Secretary from "../images/board/senthil.png";
import Treasurer from "../images/board/hari.png";
import VicePresident from "../images/board/shanmugam.png";
import JointSecretary from "../images/masters/smsa-mani.png";
import AsstJointSecretary from "../images/board/logu.png";
import Jointsecretary from "../images/board/mani.png";
import ItSecretary from "../images/masters/ytuhakavi-boobash.png";
import AsstItSecretary from "../images/masters/nellukuthiyar-saravanan.png";
import WomenrSecretary from "../images/masters/dynamic-uma.png";
import StudentSecretary from "../images/board/akash.png";
import YoutjSecretary from "../images/masters/agathiyar-mani.png";
import WelfareGvt1 from "../images/masters/minnal-vairam.png";
import WelfareGvt2 from "../images/masters/velan-moulin.png";
import Organizer from "../images/masters/bailvan-janakiramen.png";
import GroupEventSecretary from "../images/board/saravanan.png";
import ChiefTournamentDirector from "../images/board/gopal.png";
import TournamentDirector1 from "../images/board/logan.png";
import TournamentDirector2 from "../images/board/gopi.png";
import TournamentDirector3 from "../images/board/tamilselvi.png";



function BoardMembers() {
  return (
    <>
      <Header />

      {/* <div className="bg-blue-900 opacity-90 relative mt-24 bg-contain h-48 sm:h-[420px] sm:mt-28 sm:bg-cover">  
        <div className="relative w-full flex justify-start items-center flex-col pt-[12%]">
              <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-2xl  pb-4 text-shadow-lg/30">
                Tiruchirappalli  District Board of Mememers
              </h1>             
        </div>
      </div>    */}
      <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-105 sm:mt-28 sm:bg-cover">
        <div className="about-banner w-full "></div>
        <div className="relative min-h-50 flex items-center justify-center align-middle md:min-h-100 md:items-center">
          <h1 className="text-white text-center pt-10 leading-10 text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30 md:leading-16">
            Tiruchirappalli  District Silambatta Kazhgam <br /> Board of Mememers
          </h1>
        </div>
      </div>

      {/* Leadership TEAM */}
        <div className="bg-gray-100 relative pb-20">
            {/* Leadership Team */}
              <ShinyText
                text="Leadership TEAM"
                speed={1.8}
                delay={0.5}
                color="#1c398e"
                shineColor="#000000"
                spread={90}
                direction="left"
                yoyo={false}
                pauseOnHover
                disabled={false}
                className="font-extrabold text-5xl flex justify-center pb-10 pt-15 uppercase"
              />
            <div className="container relative w-full flex gap-10 flex-col justify-center flex-wrap mt-5 pb-10 md:flex-row md:gap-5">
              <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[31%]">
                <div className="w-full pt-5">
                  <img className="w-full bg-gray-100 rounded-4xl" src={President ? President : userImg} alt="" />
                </div>
                <div className="text-center text-blue-900 group-hover:text-black my-5">
                  <h4 className="text-2xl font-extrabold">
                    M.Vijayaraj
                    <sub className="font-bold text-xs top-0 pl-1">B.A., B.L, M.L.,</sub>
                  </h4>
                  <h6 className="font-medium">President, TDSK</h6>
                </div>
              </div>
              <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[31%]">
                {/* <div className="rounded-full bg-gray-200 w-1/2 pt-5">
                  <img className="w-full h-full object-cover rounded-full" src= {Senthil} alt="Senthil Kumar" />
                  <img className="w-full rounded-4xl" src={Treasurer ? Treasurer : userImg} alt="" />
                </div> */}
                <div className="w-full pt-5">
                  <img className="w-full rounded-4xl" src={Secretary ? Secretary : userImg} alt="" />
                </div>
                <div className="text-center text-blue-900 group-hover:text-black my-5">
                  <h4 className="text-2xl font-extrabold">
                    S.Senthil Kuamr
                    <sub className="font-bold text-xs top-0 pl-1">M.Com</sub>
                  </h4>
                  <h6 className="font-medium">Secretary, TDSK</h6>
                </div>
              </div>
              <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[31%]">
                <div className="w-full pt-5">
                  <img className="w-full rounded-4xl" src={Treasurer ? Treasurer : userImg} alt="" />
                </div>
                <div className="text-center text-blue-900 group-hover:text-black my-5">
                  <h4 className="text-2xl font-extrabold">
                    V.Hari Kumar
                    <sub className="font-bold text-xs top-0 pl-1">B.Com</sub>
                  </h4>
                  <h6 className="font-medium">Treasurer, TDSK</h6>
                </div>
              </div>
            </div>

            {/* Core Leadership Team */}
            <ShinyText
              text="Core Leadership Team"
              speed={1.8}
              delay={0.5}
              color="#1c398e"
              shineColor="#000000"
              spread={90}
              direction="left"
              yoyo={false}
              pauseOnHover
              disabled={false}
              className="font-extrabold text-5xl flex justify-center py-5 mt-10 uppercase"
            />
            <div className="container relative w-full flex gap-5 flex-col justify-center flex-wrap mt-10 md:flex-row">
              <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                <div className="w-full pt-5">
                  <img className="w-full rounded-4xl" src={VicePresident ? VicePresident : userImg} alt="" />
                </div>
                <div className="text-center text-blue-900 group-hover:text-black my-5">
                  <h4 className="text-2xl font-extrabold">G.N.Shanmuga Sundaram</h4>
                  <h6 className="font-medium">Vice President</h6>
                  {/* <p className="text-blue-900 capitalize">Nanbargal Silambakoodam</p> */}
                </div>
              </div>
              <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                <div className="w-full pt-5">
                  <img className="w-full rounded-4xl" src={JointSecretary ? JointSecretary : userImg} alt="" />
                </div>
                <div className="text-center text-blue-900 group-hover:text-black my-5">
                  <h4 className="text-2xl font-extrabold">B.Manikandan</h4>
                  <h6 className="font-medium">Joint Secretary</h6>
                  {/* <p className="text-blue-900 capitalize">South Indian martial arts sports academy </p> */}
                </div>
              </div> 
              <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                <div className="w-full pt-5">
                  <img className="w-full rounded-4xl" src={AsstJointSecretary ? AsstJointSecretary : userImg} alt="" />
                </div>
                <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                  <h4 className="realtive text-2xl font-extrabold">
                    N.Lokeshwaran
                    <sub className="font-bold text-xs top-0 pl-1">
                      B.A., M.Ped.,
                    </sub>
                  </h4>
                  <h6 className="font-medium">Assistant Joint Secretary</h6>
                  {/* <p className="text-blue-900 capitalize">L. Veerappan Silambatta Kazhagam </p> */}
                </div>
              </div>  
              <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                <div className="w-full pt-5">
                  <img className="w-full rounded-4xl" src={Jointsecretary ? Jointsecretary : userImg} alt="" />
                </div>
                <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                  <h4 className="realtive text-2xl font-extrabold">
                    S.Manikandan
                    <sub className="font-bold text-xs top-0 pl-1">
                      BCA, M.Ped,
                    </sub>
                  </h4>
                  <h6 className="font-medium">Joint Secretary</h6>
                  {/* <p className="text-blue-900 capitalize">Vengai veeran silambakoodam </p>                   */}
                </div>
              </div>
            </div>

              {/* Tournament Team Members */}
              <ShinyText
                text="Tournament Team"
                speed={1.8}
                delay={0.5}
                color="#1c398e"
                shineColor="#000000"
                spread={90}
                direction="left"
                yoyo={false}
                pauseOnHover
                disabled={false}
                className="font-extrabold text-5xl flex justify-center py-5 mt-10 uppercase"
              />
              <div className="container relative w-full flex gap-5 flex-col justify-center flex-wrap mt-10 md:flex-row">
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={ChiefTournamentDirector ? ChiefTournamentDirector : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5">
                    <h4 className="text-2xl font-extrabold">
                      S.Gopalakirshnan
                      <sub className="font-bold text-xs top-0 pl-1">B.E., DME</sub>
                    </h4>
                    <h6 className="font-medium">Chief Tournament Director</h6>
                    {/* <p className="text-blue-900 capitalize">Jothivel silambakoodam </p> */}
                  </div>
                </div> 
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={TournamentDirector3} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      S.S.Tamilselvi
                    </h4>
                    <h6 className="font-medium">Tournament Director</h6>
                    {/* <p className="text-blue-900 capitalize"><p className="text-blue-900 capitalize">SS Thangavel silambakoodam </p> */}
                  </div>
                </div>         
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    {/* <img className="rounded-full border-2 border-blue-900" src={Loganathan} alt="B.Loganathan" /> */}
                    <img className="w-full rounded-4xl" src={TournamentDirector1 ? TournamentDirector1 : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      B.Loganathan
                      <sub className="font-bold text-xs top-0 pl-1">B.Sc., MCA, B.Ed.,</sub>
                    </h4>
                    <h5 className="font-medium">State Flyuing Squard - TNSA</h5>
                    <h6 className="font-medium">Tournament Director</h6>
                    {/* <p className="text-blue-900 capitalize">Tamilvel silambakoodam </p> */}
                  </div>
                </div>  
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={TournamentDirector2 ? TournamentDirector2 : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      E.Gopiraj
                      <sub className="font-bold text-xs top-0 pl-1">B.E.,</sub>
                    </h4>
                    <h6 className="font-medium">Tournament Director</h6>
                    {/* <p className="text-blue-900 capitalize">Sri Ammen silambakoodam </p> */}
                  </div>
                </div>
                
              </div>

              {/* Inforamtion Technology Team Members */}
              <ShinyText
                text="Inforamtion Technology Team"
                speed={1.8}
                delay={0.5}
                color="#1c398e"
                shineColor="#000000"
                spread={90}
                direction="left"
                yoyo={false}
                pauseOnHover
                disabled={false}
                className="font-extrabold text-5xl flex justify-center py-5 mt-10 uppercase"
              />
              <div className="container relative w-full flex gap-5 flex-col justify-center flex-wrap mt-10 md:flex-row">
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={ItSecretary ? ItSecretary : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5">
                    <h4 className="text-2xl font-extrabold">
                      P.Boobesh Kumar
                      <sub className="font-bold text-xs top-0 pl-1">
                        M.Sc., B.Ed.,
                      </sub>
                    </h4>
                    <h5 className="font-medium">State Flyuing Squard - TNSA</h5>
                    <h6 className="font-medium">IT Wing Secretary</h6>
                    {/* <p className="text-blue-900 capitalize">Yuthakavi silambakoodam </p> */}
                  </div>
                </div>
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={AsstItSecretary ? AsstItSecretary : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      S.Saravanan
                      <sub className="font-bold text-xs top-0 pl-1">MCA.,B.Ped.,</sub>
                    </h4>
                    <h6 className="font-medium">Joint Secretary IT Wing</h6>
                    {/* <p className="text-blue-900 capitalize">Nellukuthiyaar Martial Arts</p> */}
                  </div>
                </div>
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      Mr.Kerthi Varman
                      <sub className="font-bold text-xs top-0 pl-1">BCA</sub>
                    </h4>
                    <h6 className="font-medium">Members</h6>
                    {/* <p className="text-blue-900 capitalize">Nanbargal Silambakoodam</p> */}
                  </div>
                </div>
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      Mr.Akash 
                      <sub className="font-bold text-xs top-0 pl-1">B.Sc.,</sub>
                    </h4>
                    <h6 className="font-medium">Members</h6>
                    {/* <p className="text-blue-900 capitalize">Nanbargal Silambakoodam</p> */}
                  </div>
                </div>
                
              </div>

              {/* Curltural Team Members */}
              <ShinyText
                text="Curltural Team"
                speed={1.8}
                delay={0.5}
                color="#1c398e"
                shineColor="#000000"
                spread={90}
                direction="left"
                yoyo={false}
                pauseOnHover
                disabled={false}
                className="font-extrabold text-5xl flex justify-center py-5 mt-10 uppercase"
              />
              <div className="container relative w-full flex gap-5 flex-col justify-center flex-wrap mt-10 md:flex-row">
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={GroupEventSecretary ? GroupEventSecretary : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">B.Saravanan</h4>
                    <h6 className="font-medium">Group Event Secretary</h6>
                    {/* <p className="text-blue-900 capitalize">Mutamil Silambakkodam</p> */}
                  </div>
                </div>
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%] ">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={Organizer ? Organizer : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      R.Janakiraman
                    </h4>
                    <h6 className="font-medium">Organizer</h6>
                    {/* <p className="text-blue-900 capitalize">Bailvan Ramamoorthi Silambam School</p> */}
                  </div>
                </div>                          
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={WelfareGvt1 ? WelfareGvt1 : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      M.Vairavel
                      <sub className="font-bold text-xs top-0 pl-1"></sub>
                    </h4>
                    <h6 className="font-medium">Welfare Government Schemes</h6>
                    {/* <p className="text-blue-900 capitalize">Minnal Silambam Acadmy</p> */}
                  </div>
                </div>
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={WelfareGvt2 ? WelfareGvt2 : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      G.Moulin
                      <sub className="font-bold text-xs top-0 pl-1">BCA, B.P.Ed, DSMA</sub>
                    </h4>
                    <h6 className="font-medium">Welfare Government Schemes</h6>
                    {/* <p className="text-blue-900 capitalize">Velan Sports Academy </p> */}
                  </div>
                </div>
              </div>

              {/* Unity Team Members */}
              <ShinyText
                text="Unity Team"
                speed={1.8}
                delay={0.5}
                color="#1c398e"
                shineColor="#000000"
                spread={90}
                direction="left"
                yoyo={false}
                pauseOnHover
                disabled={false}
                className="font-extrabold text-5xl flex justify-center py-5 mt-10 uppercase"
              />
              <div className="container relative w-full flex gap-5 flex-col justify-center flex-wrap mt-10 md:flex-row">
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={WomenrSecretary ? WomenrSecretary : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      P.Umarani
                      <sub className="font-bold text-xs top-0 pl-1">B.Com</sub>
                    </h4>
                    <h6 className="font-medium">Women's Team Secretary</h6>
                    {/* <p className="text-blue-900 capitalize">Dynamic street Fight Silambam academy</p> */}
                  </div>
                </div>
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={YoutjSecretary ? YoutjSecretary : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      J.Manikandan
                      <sub className="font-bold text-xs top-0 pl-1"></sub>
                    </h4>
                    <h6 className="font-medium">Youth Team Secretary</h6>
                    {/* <p className="text-blue-900 capitalize">Agathiyar silambamkoodam</p> */}
                  </div>
                </div>
                <div className="group w-full flex flex-col items-center px-6 py-3 shadow-2xl hover:bg-blue-100 rounded-xl md:w-[23%]">
                  <div className="w-full pt-5">
                    <img className="w-full rounded-4xl" src={StudentSecretary ? StudentSecretary : userImg} alt="" />
                  </div>
                  <div className="text-center text-blue-900 group-hover:text-black my-5 relative">
                    <h4 className="realtive text-2xl font-extrabold">
                      G.Akash
                      <sub className="font-bold text-xs top-0 pl-1">BCA</sub>
                    </h4>
                    <h6 className="font-medium">Student Union Secretary</h6>
                    {/* <p className="text-blue-900 capitalize">Agathiyar silambamkoodam</p> */}
                  </div>
                </div>    
              </div>
          </div>

      <Footer />
    </>
  );
}

export default BoardMembers;
