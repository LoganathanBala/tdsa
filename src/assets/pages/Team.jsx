import Header from "../inc/Header.jsx";
import Footer from "../inc/Footer.jsx";
import userImg from "../images/user.png";
import genralBanner from "../images/general-banner.png";
import mailIcon from "../images/mail-icon.png";
import mobileIcon from "../images/mobile-icon.png";
import locationIcon from "../images/location-icon.png";

import { useParams } from "react-router-dom";
import { clubpeople } from "./Club/ClubDetails.js";
import createSlug from "./Club/createSlug.js";
 
const Team = () => {
  const { clubname } = useParams();

  const clubList = clubpeople.find(
    (item) => createSlug(item.clubname) === clubname
  );
  

  if (!clubList) {
    return <h2 className="text-2xl font-bold text-center pt-80 text-red-500 flex justify-center align-center w-full h-auto">Data not found</h2>;
  }

   
//   console.log("URL Parameter:", clubname);
//   console.log("Club Array:", clubpeople);
//   console.log(
//     "Generated Slug:",
//     createSlug(clubList?.clubname)
//   );

  return (
    <>
      <Header />
          <div key={clubList.id}>            
            <div className="relative bg-blue-900 mt-24 bg-contain h-56  sm:h-155 sm:mt-28 sm:bg-cover">  
              <div className="team-banner w-full">
                <img 
                  src={clubList.bannerImg ? clubList.bannerImg : genralBanner}
                  alt={clubList.clubname}
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h1 className="text-white text-2xl font-extrabold uppercase lg:text-6xl md:text-4xl text-shadow-lg/30">
                    {clubList.clubname}
                  </h1>
                </div>           
            </div>
                         
            </div>

          <div className="bg-gray-200 p-10">
            <div className="realtive flex items-center w-full gap-2 justify-center pb-10">
              <div className="border-t-3 w-10 md:w-15 border-blue-600"></div>
              <h2 className="text-xl md:text-3xl font-bold text-blue-800">Leading Team</h2>
              <div className="border-t-3 w-10 md:w-15 border-blue-600"></div>
            </div>

            <div className="relative flex flex-col justify-start w-full align-middle items-center gap-10 md:flex-row">
              <div className="rounded-2xl w-full md:w-1/3 flex items-center gap-5 bg-white p-5 flex-col md:flex-row">
                <div className=" relative rounded-full bg-gray-200 w-3/4 md:w-[30%]">
                  <img className="w-full h-full object-cover rounded-full" src= {clubList.masterimageId ? clubList.masterimageId : userImg} alt="" />
                </div>
                <div className="relative flex flex-col items-center justify-center md:items-start">
                  <div className="flex items-center justify-center flex-col md:flex-row md:gap-1">
                      <h4 className="text-2xl font-semibold">{clubList.mastername}</h4>
                       <p className="text-[10px] font-bold relative top-1">{clubList.masterQulification}</p>
                  </div>   
                  <h6 className="text-blue-900">Founder & Master</h6>
                  <h6 className="text-blue-900">{clubList.tdskPosting ? clubList.tdskPosting +', TDSK' : ""}</h6>
                </div>
              </div>
              
                {(clubList.femalecocah || clubList.malecoach) && (
                  <>

                    {clubList.femalecocah && (
                      <div className="rounded-2xl w-full md:w-1/3 flex items-center gap-5 bg-white p-5 flex-col md:flex-row">
                        <div className="rounded-full bg-gray-200 w-3/4 md:w-[30%]">
                          <img className="w-full h-full object-cover rounded-full" src= {clubList.fmaleimageId ? clubList.fmaleimageId : userImg} alt="" />
                        </div>
                        <div className="relative flex flex-col items-center justify-center md:items-start">
                          <div className="flex items-center justify-center flex-col md:flex-row md:gap-1">
                              <h4 className="text-2xl font-semibold">{clubList.femalecocah}</h4>
                              <p className="text-[10px] font-bold relative top-1">{clubList.femaleQulification}</p>
                          </div>  
                          <h6 className="text-blue-900">Female Coach</h6>
                        </div>
                      </div>
                    )}

                    {clubList.malecoach && (
                      <div className="rounded-2xl w-full md:w-1/3 flex items-center gap-5 bg-white p-5 flex-col md:flex-row">
                        <div className="rounded-full bg-gray-200 w-3/4 md:w-[30%]">
                          <img className="w-full h-full object-cover rounded-full" src= {clubList.maleimageId ? clubList.maleimageId : userImg} alt="" />
                        </div>
                        <div className="relative flex flex-col items-center justify-center md:items-start">
                          <div className="flex items-center justify-center flex-col md:flex-row md:gap-1">
                              <h4 className="text-2xl font-semibold">{clubList.malecoach}</h4>
                              <p className="text-[10px] font-bold relative top-1">{clubList.maleQulfiacation}</p>
                          </div>  
                          <h6 className="text-blue-900">Male Coach</h6>
                        </div>
                      </div>
                    )}

                  </>
                )}



            </div>

            <div className="flex flex-col items-start justify-between gap-10 w-full mt-15 mb-5 lg:flex-row">
              <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 rounded-2xl md:w-1/2">  
              <img className="w-full h-full object-cover rounded-2xl" src= {clubList.aboutImg ? clubList.aboutImg : "userImg"} alt={clubList.clubname} />          
              </div>
              <div className="w-full text-center md:w-1/2 md:text-left">
                <h3 className="text-2xl md:text-4xl font-bold text-blue-950 pb-4 capitalize">
                  About {clubList.clubname}
                </h3>
                <p className="font-medium text-lg text-blue-950">
                  {clubList.aboutContent}
                </p>
              </div>
            </div>

            <div className="p-8 rounded-lg flex justify-center items-center gap-5 bg-blue-950 w-full mt-15 flex-wrap md:flex-row md:p-10 md:gap-0">
              <div className="flex justify-center items-center gap-2 w-40 md:w-1/4 flex-col">
                <h4 className="text-5xl font-bold text-white">{clubList.totalPlayers ? clubList.totalPlayers : '00'}</h4>
                <h6 className="text-md font-semibold text-white">Total Players</h6>
              </div>
              <div className="flex justify-center items-center gap-2 w-40 md:w-1/4 flex-col">
                <h4 className="text-5xl font-bold text-white">{clubList.experience ? clubList.experience : '00'}+</h4>
                <h6 className="text-md font-semibold text-white">Yeras of Experience</h6>
              </div>
              <div className="flex justify-center items-center gap-2 w-40 md:w-1/4 flex-col">
              <h4 className="text-5xl font-bold text-white">{clubList.studentsTrained ? clubList.studentsTrained : '00'}+</h4>
                <h6 className="text-md font-semibold text-white">Students Trained</h6>
              </div>
              <div className="flex justify-center items-center gap-2 w-40 md:w-1/4 flex-col">
              <h4 className="text-5xl font-bold text-white">{clubList.awardsReceived ? clubList.awardsReceived : '00'}+</h4>
                <h6 className="text-md font-semibold text-white">Awards Recevied</h6>
              </div>
            </div>

            <div className="realtive flex items-center w-full gap-2 justify-center py-10 md:py-20">
              <div className="border-t-3 w-10 md:w-15 border-blue-600"></div>
              <h2 className="text-xl md:text-3xl font-bold text-blue-800">Contact Details</h2>
              <div className="border-t-3 w-10 md:w-15 border-blue-600"></div>
            </div>


            <div className="w-full flex justify-between gap-5 items-start flex-col md:flex-row md:mx-4 mb-10">
              <div className="address gap-1 flex flex-col w-3/4 align-middle">
              <h6 className="text-lg text-left font-bold text-blue-800">{clubList.clubname} Address</h6>                
                {clubList.address ?  
                <>
                  <div className="flex gap-1 items-center">
                    <img className="w-5" src= {locationIcon} alt="location-icon" /> :
                    <p className="">{clubList.address ? clubList.address : 'Address not available'}</p>
                  </div>
                </> : ''}
                {clubList.mailId ?  
                <>
                  <div className="flex gap-1 items-center">
                    <img className="w-5" src= {mailIcon} alt="mail-icon" /> :
                    <a className="hover:text-yellow-800 hover:underline" href={`mailto:${clubList.mailId}`} >{clubList.mailId}</a>
                  </div>
                </> : ''}
                {clubList.cnumaber ?  
                <>
                  <div className="flex gap-1 items-center">
                    <img className="w-5" src = {mobileIcon} alt="mobile-icon" /> :
                    <a className="hover:text-yellow-800 hover:underline" href={`tel:${clubList.cnumaber}`} >{clubList.cnumaber}</a>
                  </div>
                </> : ''}                
              </div>              
              <div className="branches flex flex-col gap-2 w-3/4 align-middle">
                <h6 className="text-lg text-left font-bold text-blue-800">{clubList.clubname} Branches</h6>
                <ul className="list-disc list-inside flex flex-col gap-1">
                  <li><a className="hover:underline hover:text-yellow-800" href={clubList.branch1link ? clubList.branch1link : '#'} target="_blank" rel="noopener noreferrer">{clubList.branch1 ? clubList.branch1 : 'Branch 1'}</a></li>
                  {clubList.branch2link ?
                   <>
                    <li><a className="hover:underline hover:text-yellow-800" href={clubList.branch2link ? clubList.branch2link : '#'} target="_blank" rel="noopener noreferrer">{clubList.branch2 ? clubList.branch2 : ''}</a></li>
                   </> : 
                   ''
                   }
                   {clubList.branch3link ?
                   <>
                    <li><a className="hover:underline hover:text-yellow-800" href={clubList.branch3link ? clubList.branch3link : '#'} target="_blank" rel="noopener noreferrer">{clubList.branch3 ? clubList.branch3 : ''}</a></li>
                   </> : 
                   ''
                   }
                </ul>
              </div>
              <div className="social-media flex flex-col gap-2 w-3/4 items-start align-middle">          
                <h6 className="text-lg text-left font-bold text-blue-800">{clubList.clubname} Social Media</h6>
                <div className="flex justify-content items-center gap-2 flex-row flex-wrap">
                <p><a className="hover:text-yellow-800 hover:underline" href={clubList.facebook ? clubList.facebook : '#'} target="_blank" rel="noopener noreferrer"> Facebook</a></p>
                | <p><a className="hover:text-yellow-800 hover:underline" href={clubList.instagram ? clubList.instagram : '#'} target="_blank" rel="noopener noreferrer"> Instagram</a></p>
                | <p><a className="hover:text-yellow-800 hover:underline" href={clubList.youtube ? clubList.youtube : '#'} target="_blank" rel="noopener noreferrer"> Youtube</a></p>
                </div>
              </div>              
            </div>
          </div>  
        </div> 
      <Footer />       
    </> 

  );
};

export default Team;



// function Team() {
//   const { id } = useParams();
//   const clubList = clubpeople.find((item) => item.id === Number(id));
//   if (!clubList) {
//     return <h2>Data not found</h2>;
//   }
 
//   // const clubItems = clubpeople.map(club =>        
//     // <div key={clubList.id}>
//     //   <div className="relative bg-blue-900 mt-24 bg-contain h-48 sm:h-105 sm:mt-28 sm:bg-cover">  
//     //       <div className="about-banner team-banner w-full">
//     //       <img 
//     //         // src={getImageUrl(club)}
//     //         // alt={club.name}
//     //     />
//     //       </div>
//     //       <div className="relative min-h-50 flex justify-center align-middle md:min-h-100 md:items-center">
//     //           <h1 className="text-white text-center leading-16 text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
//     //             {clubList.clubname}
//     //           </h1>
//     //       </div>
//     //   </div>
//     //   <div className="bg-gray-200 p-10">
//     //     <div className="realtive flex items-center w-full gap-2 justify-center pb-10">
//     //       <div className="border-t-3 w-15 border-blue-600"></div>
//     //       <h2 className="text-3xl font-bold text-blue-800">Leading Team</h2>
//     //       <div className="border-t-3 w-15 border-blue-600"></div>
//     //     </div>

//     //     <div className="relative flex flex-col justify-between w-full align-middle items-center gap-10 md:flex-row">
//     //       <div className="rounded-2xl w-1/3 flex items-center gap-5 bg-white p-5">
//     //         <div className="rounded-full w-[30%]">
//     //           <img src={userImg} alt="" />
//     //         </div>
//     //         <div className="relative flex flex-col">
//     //           <h4 className="text-2xl font-semibold">{clubList.mastername} <sub className="text-sm absolute top-2.5 pl-1">{clubList.masterQulification}</sub></h4>
//     //           <h6 className="text-blue-900">Founder & Master</h6>
//     //         </div>
//     //       </div>
//     //       <div className="rounded-2xl w-1/3 flex items-center gap-5 bg-white p-5">
//     //         <div className="rounded-full w-[30%]">
//     //           <img src={userImg} alt="" />
//     //         </div>
//     //         <div className="relative flex flex-col">
//     //           <h4 className="text-2xl font-semibold">Female Coach Name <sub className="text-sm absolute top-2.5 pl-1">Test</sub></h4>
//     //           <h6 className="text-blue-900">Female Coach</h6>
//     //         </div>
//     //       </div>
//     //       <div className="rounded-2xl w-1/3 flex items-center gap-5 bg-white p-5">
//     //         <div className="rounded-full w-[30%]">
//     //           <img src={userImg} alt="" />
//     //         </div>
//     //         <div className="relative flex flex-col">
//     //           <h4 className="text-2xl font-semibold">Male Coach Name <sub className="text-sm absolute top-2.5 pl-1">Test</sub></h4>
//     //           <h6 className="text-blue-900">Male Coach</h6>
//     //         </div>
//     //       </div>
//     //     </div>

//     //     <div className="flex flex-col items-center justify-between gap-10 w-full mt-15 mb-5 md:flex-row lg:flex-row">
//     //       <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2">            
//     //       </div>
//     //       <div className="w-full text-center md:w-1/2 md:text-left">
//     //         <h3 className="text-4xl font-bold text-blue-950 pb-4 capitalize">
//     //           About {clubList.clubname}
//     //         </h3>
//     //         <p className=" font-medium text-blue-950">
//     //           {clubList.aboutContent}
//     //         </p>
//     //       </div>
//     //     </div>

//     //     <div className="p-10 rounded-lg flex bg-blue-950 w-full mt-15 flex-wrap justify-center md:flex-row">
//     //       <div className="flex justify-center items-center w-1/4 flex-col">
//     //         <h4 className="text-5xl font-bold text-white">10+</h4>
//     //         <h6 className="text-md font-semibold text-white">Total Players</h6>
//     //       </div>
//     //       <div className="flex justify-center items-center w-1/4 flex-col">
//     //         <h4 className="text-5xl font-bold text-white">8+</h4>
//     //         <h6 className="text-md font-semibold text-white">Experience</h6>
//     //       </div>
//     //       <div className="flex justify-center items-center w-1/4 flex-col">
//     //       <h4 className="text-5xl font-bold text-white">20+</h4>
//     //         <h6 className="text-md font-semibold text-white">Students Trained</h6>
//     //       </div>
//     //       <div className="flex justify-center items-center w-1/4 flex-col">
//     //       <h4 className="text-5xl font-bold text-white">5+</h4>
//     //         <h6 className="text-md font-semibold text-white">Awards Recevied</h6>
//     //       </div>
//     //     </div>

//     //     <div className="realtive flex items-center w-full gap-2 justify-center py-20">
//     //       <div className="border-t-3 w-15 border-blue-600"></div>
//     //       <h2 className="text-3xl font-bold text-blue-800">Contact Deatils</h2>
//     //       <div className="border-t-3 w-15 border-blue-600"></div>
//     //     </div>


//     //     <div className="w-full flex justify-between items-center flex-col md:flex-row md:mx-4 mb-10">
//     //     <div className="address flex items-center justify-center w-3/4 align-middle">
//     //       <p>dcjklbdslkcjbd sljbclkjds , dhcb ljksdbclkj sdbclkjdb,<br/>
//     //       licbdsclib</p>
//     //     </div>
//     //     <div className="social-media flex flex-col gap-2 w-3/4 items-center align-middle">          
//     //         <p>Facebook:<a href="#"></a></p>
//     //         <p>Instagram:<a href="#"></a></p>
//     //         <p>Youtube:<a href="#"></a></p>
//     //     </div>
//     //     <div className="branches flex gap-2 w-3/4 align-middle items-center justify-center">
//     //       <ul>
//     //         <li>Branche 1</li>
//     //         <li>Branche 2</li>
//     //         <li>Branche 3</li>
//     //       </ul>
//     //     </div>
//     //     </div>
//     //   </div>  
//     // </div> 
//   // );
//   return (
//     <>
//       <Header />
//           <div key={clubList.id}>            
//             <div className="relative bg-blue-900 mt-24 bg-contain h-56  sm:h-155 sm:mt-28 sm:bg-cover">  
//               <div className="team-banner w-full">
//                 <img 
//                   src={clubList.bannerImg ? clubList.bannerImg : genralBanner}
//                   alt={clubList.clubname}
//                   className="w-full h-full object-cover opacity-50"
//                 />
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
//                     {clubList.clubname}
//                   </h1>
//                 </div>           
//             </div>
                         
//             </div>
//           <div className="bg-gray-200 p-10">
//             <div className="realtive flex items-center w-full gap-2 justify-center pb-10">
//               <div className="border-t-3 w-15 border-blue-600"></div>
//               <h2 className="text-3xl font-bold text-blue-800">Leading Team</h2>
//               <div className="border-t-3 w-15 border-blue-600"></div>
//             </div>

//             <div className="relative flex flex-col justify-between w-full align-middle items-center gap-10 md:flex-row">
//               <div className="rounded-2xl w-1/3 flex items-center gap-5 bg-white p-5">
//                 <div className=" relative rounded-full bg-gray-200 w-[30%]">
//                   <img className="w-full h-full object-cover rounded-full" src= {clubList.masterimageId ? clubList.masterimageId : userImg} alt="" />
//                 </div>
//                 <div className="relative flex flex-col">
//                   <div className="flex gap-1 items-center">
//                       <h4 className="text-2xl font-semibold">{clubList.mastername}</h4>
//                        <p className="text-[10px] font-bold relative top-1">{clubList.masterQulification}</p>
//                   </div>   
//                   <h6 className="text-blue-900">Founder & Master</h6>
//                 </div>
//               </div>
//               <div className="rounded-2xl w-1/3 flex items-center gap-5 bg-white p-5">
//                 <div className="rounded-full bg-gray-200 w-[30%]">
//                   <img className="w-full h-full object-cover rounded-full" src= {clubList.fmaleimageId ? clubList.fmaleimageId : userImg} alt="" />
//                 </div>
//                 <div className="relative flex flex-col">
//                   <div className="flex gap-1 items-center">
//                       <h4 className="text-2xl font-semibold">{clubList.femalecocah}</h4>
//                        <p className="text-[10px] font-bold relative top-1">{clubList.femaleQulification}</p>
//                   </div>  
//                   <h6 className="text-blue-900">Female Coach</h6>
//                 </div>
//               </div>
//               <div className="rounded-2xl w-1/3 flex items-center gap-5 bg-white p-5">
//                 <div className="rounded-full bg-gray-200 w-[30%]">
//                   <img className="w-full h-full object-cover rounded-full" src= {clubList.maleimageId ? clubList.maleimageId : userImg} alt="" />
//                 </div>
//                 <div className="relative flex flex-col">
//                   <div className="flex gap-1 items-center">
//                       <h4 className="text-2xl font-semibold">{clubList.malecoach}</h4>
//                        <p className="text-[10px] font-bold relative top-1">{clubList.maleQulfiacation}</p>
//                   </div>  
//                   <h6 className="text-blue-900">Male Coach</h6>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col items-center justify-between gap-10 w-full mt-15 mb-5 md:flex-row lg:flex-row">
//               <div className="w-full bg-linear-to-tl from-white-500 to-blue-900 h-96 md:w-1/2">            
//               </div>
//               <div className="w-full text-center md:w-1/2 md:text-left">
//                 <h3 className="text-4xl font-bold text-blue-950 pb-4 capitalize">
//                   About {clubList.clubname}
//                 </h3>
//                 <p className=" font-medium text-blue-950">
//                   {clubList.aboutContent}
//                 </p>
//               </div>
//             </div>

//             <div className="p-10 rounded-lg flex bg-blue-950 w-full mt-15 flex-wrap justify-center md:flex-row">
//               <div className="flex justify-center items-center w-1/4 flex-col">
//                 <h4 className="text-5xl font-bold text-white">10+</h4>
//                 <h6 className="text-md font-semibold text-white">Total Players</h6>
//               </div>
//               <div className="flex justify-center items-center w-1/4 flex-col">
//                 <h4 className="text-5xl font-bold text-white">8+</h4>
//                 <h6 className="text-md font-semibold text-white">Experience</h6>
//               </div>
//               <div className="flex justify-center items-center w-1/4 flex-col">
//               <h4 className="text-5xl font-bold text-white">20+</h4>
//                 <h6 className="text-md font-semibold text-white">Students Trained</h6>
//               </div>
//               <div className="flex justify-center items-center w-1/4 flex-col">
//               <h4 className="text-5xl font-bold text-white">5+</h4>
//                 <h6 className="text-md font-semibold text-white">Awards Recevied</h6>
//               </div>
//             </div>

//             <div className="realtive flex items-center w-full gap-2 justify-center py-20">
//               <div className="border-t-3 w-15 border-blue-600"></div>
//               <h2 className="text-3xl font-bold text-blue-800">Contact Deatils</h2>
//               <div className="border-t-3 w-15 border-blue-600"></div>
//             </div>


//             <div className="w-full flex justify-between items-center flex-col md:flex-row md:mx-4 mb-10">
//             <div className="address flex items-center justify-center w-3/4 align-middle">
//               <p>{clubList.address ? clubList.address : 'Address not available'}</p>
//             </div>
            
//             <div className="branches flex gap-2 w-3/4 align-middle items-center justify-center">
//               <ul>
//                 <li>{clubList.branch1 ? clubList.branch1 : 'Branch 1'}</li>
//                 <li>{clubList.branch2 ? clubList.branch2 : 'Branch 2'}</li>
//                 <li>{clubList.branch3 ? clubList.branch3 : 'Branch 3'}</li>
//               </ul>
//             </div>
//             <div className="social-media flex flex-col gap-2 w-3/4 items-start pl-50 align-middle">          
//                 <p>Facebook:<a className="text-blue-500 hover:underline" href={clubList.facebook ? clubList.facebook : '#'} target="_blank" rel="noopener noreferrer"> Link</a></p>
//                 <p>Instagram:<a className="text-blue-500 hover:underline" href={clubList.instagram ? clubList.instagram : '#'} target="_blank" rel="noopener noreferrer"> Link</a></p>
//                 <p>Youtube:<a className="text-blue-500 hover:underline" href={clubList.youtube ? clubList.youtube : '#'} target="_blank" rel="noopener noreferrer"> Link</a></p>
//             </div>
//             </div>
//           </div>  
//         </div> 
//       <Footer />       
//     </>  
//   );
// }

// export default Team;