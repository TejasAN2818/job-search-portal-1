import React from 'react'
import Mobile_Bottom_Navigation from '../Mobile_Bottom_Navigation'

function Mobile_Sidebar_Contact_Us({
  onMenuClick,
  onHomeClick,
  onJobsClick,
  onProfileClick,
}) {
  return (
    <div className="w-full min-h-screen bg-[#fffde8] text-black">

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-[100] w-full bg-yellow-400">
        <div className="h-[58px] px-3 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={onMenuClick}
              className="
                w-9 h-9 bg-black rounded-lg
                flex flex-col items-center justify-center
                gap-[4px]
              "
            >
              <span className="w-5 h-[2px] bg-white rounded-full" />
              <span className="w-5 h-[2px] bg-white rounded-full" />
              <span className="w-5 h-[2px] bg-white rounded-full" />
            </button>

            <div className="leading-none">
              <h1 className="text-[17px] font-extrabold text-black">
                Work Station
              </h1>

              <p className="mt-[3px] text-[7px] font-medium text-black">
                Find your Dream Job
              </p>
            </div>

          </div>

          <button
            type="button"
            className="
              flex items-center gap-1
              bg-black text-white rounded-full
              px-3 py-[5px] text-[10px] font-bold
            "
          >
            Post Jobs

            <span className="
              bg-yellow-400 text-black rounded-full
              px-[4px] py-[1px] text-[9px] font-extrabold
            ">
              Free
            </span>
          </button>

        </div>
      </header>


      {/* CONTENT */}
      <main className="pt-[58px] pb-[85px] px-4">

        <div className="pt-5">

          <h1 className="text-[22px] font-extrabold">
            Contact Us
          </h1>

          <p className="mt-2 text-[11px] text-gray-600">
            If you have any questions, suggestions or require assistance,
            please feel free to contact us.
          </p>


          {/* PHONE */}
          <div className="
            mt-6 p-4 rounded-xl bg-white
            border border-yellow-200
          ">
            <h2 className="text-[14px] font-bold">
              Phone
            </h2>

            <p className="mt-2 text-[12px] text-gray-700">
              +91 XXXXX XXXXX
            </p>
          </div>


          {/* EMAIL */}
          <div className="
            mt-3 p-4 rounded-xl bg-white
            border border-yellow-200
          ">
            <h2 className="text-[14px] font-bold">
              Email
            </h2>

            <p className="mt-2 text-[12px] text-gray-700">
              support@workstationjob.space
            </p>
          </div>


          {/* ADDRESS */}
          <div className="
            mt-3 p-4 rounded-xl bg-white
            border border-yellow-200
          ">
            <h2 className="text-[14px] font-bold">
              Address
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              Bengaluru, Karnataka, India
            </p>
          </div>


          <p className="mt-8 text-[10px] text-gray-500 text-center">
            We will try to respond to your queries as soon as possible.
          </p>

        </div>

      </main>


      {/* BOTTOM NAVIGATION */}
      <Mobile_Bottom_Navigation
        activeTab=""
        onHomeClick={onHomeClick}
        onJobsClick={onJobsClick}
        onProfileClick={onProfileClick}
      />

    </div>
  )
}

export default Mobile_Sidebar_Contact_Us