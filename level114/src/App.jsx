// import hero from "./assets/illustration-hero.svg";
// import music from"./assets/icon-music.svg";

// export default function App() {
//   return (
//     <div className="min-h-screen bg-[#e0e8ff] flex items-center justify-center p-5">
//       <div className="w-[380px] overflow-hidden rrounded-3xl bg-white shadow-2xl">
//         <img src={hero} alt="" className="w-full"/>

//         <div className="p-8 text-center">
//           <h1 className="text-3xl font-black text-[#1f2f56]">
//             Order summary
//           </h1>

//           <p className="mt-4 text-[#7280a7] leading-7">
//             You can now listen to millions of 
//             songs, audiobooks and podcasts on 
//             any device anywhere you like!
//           </p>

//           <div className="mt-6 flex items-center justify-between rounded-xl bg-[#f5f7ff] p-4">
//             <div className="flex items-center gap-4">
//               <img src={music} alt="" />

//               <div className="text-left">
//                 <h2 className="font-bold text[#1f2f56]">
//                   Annual Plan
//                 </h2>

//                 <p className="text-[#7280a7]">
//                   $59.99/year
//                 </p>
//               </div>
//             </div>

//               <button className="font-bold text-blue-700 hover:text-blue-500">
//                 Change
//               </button>
//           </div>

//               <button className="mt-8 w-full
//                rounded-xl bg-[#3829e0] py-4 font-bold
//               text-white shadow-xl tarsition
//               hover:bg-[#766cf1]">
//                 Proceed to payment
//               </button>

//               <button className="mt-6 font-bold 
//               text-[#7280a7] hover:text-[1f2f56]">
//                 cancel Order
//               </button>
//         </div>
//       </div>
//     </div>
//   );
// }

export default function App() {
  return (
    <div className="min-h-screen bg-cyan-500 flex items-center justify-center px-4">
      <div className="w-[350px] overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Top Pattern */}
        <div className="h-36 bg-[url('/bg-pattern-card.svg')] bg-cover"></div>

        {/* Avatar */}
        <div className="-mt-14 flex justify-center">
          <img
            src="/image-victor.jpg"
            alt="Victor"
            className="h-28 w-28 rounded-full border-4 border-white object-cover"
          />
        </div>

        {/* Info */}
        <div className="mt-6 text-center">
          <h1 className="text-2xl font-bold text-slate-800">
            Victor Crest{" "}
            <span className="font-normal text-gray-500">26</span>
          </h1>

          <p className="mt-2 text-gray-500">London</p>
        </div>

        <hr className="my-7" />

        {/* Stats */}
        <div className="mb-8 flex justify-around text-center">
          <div>
            <h2 className="text-xl font-bold">80K</h2>
            <p className="text-xs tracking-[3px] text-gray-500">
              Followers
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">803K</h2>
            <p className="text-xs tracking-[3px] text-gray-500">
              Likes
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">1.4K</h2>
            <p className="text-xs tracking-[3px] text-gray-500">
              Photos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}