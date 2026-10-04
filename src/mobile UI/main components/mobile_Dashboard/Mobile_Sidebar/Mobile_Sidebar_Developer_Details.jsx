import React from 'react'
import Mobile_Bottom_Navigation from '../Mobile_Bottom_Navigation'

function Mobile_Sidebar_Developer_Details({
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
              <h1 className="text-[17px] font-extrabold">
                Work Station
              </h1>

              <p className="mt-[3px] text-[7px] font-medium">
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
            Developer Details
          </h1>


          <div className="
            mt-6 p-5 rounded-2xl bg-white
            border border-yellow-200
            shadow-sm
          ">

            <div className="
              w-[70px] h-[70px]
              mx-auto
              rounded-full
              bg-[#1475b5]
              flex items-center justify-center
            ">
              <span className="text-white text-[25px] font-bold">
                WS
              </span>
            </div>


            <h2 className="
              mt-4
              text-center
              text-[17px]
              font-extrabold
            ">
              Work Station
            </h2>


            <p className="
              mt-1
              text-center
              text-[11px]
              text-gray-500
            ">
              Job Search Platform
            </p>


            <div className="mt-6 space-y-3">

              <div>
                <p className="text-[10px] text-gray-500">
                  Platform
                </p>

                <p className="text-[12px] font-semibold">
                  Work Station
                </p>
              </div>


              <div>
                <p className="text-[10px] text-gray-500">
                  Website
                </p>

                <p className="text-[12px] font-semibold">
                  workstationjob.space
                </p>
              </div>


              <div>
                <p className="text-[10px] text-gray-500">
                  Location
                </p>

                <p className="text-[12px] font-semibold">
                  Bengaluru, Karnataka, India
                </p>
              </div>

            </div>

          </div>


          <p className="
            mt-6
            text-[11px]
            leading-5
            text-gray-600
            text-center
          ">
            This platform is developed and maintained to provide
            a simple job discovery experience for users.
          </p>


          <p className="mt-8 text-[10px] text-gray-500 text-center">
            © Work Station. All rights reserved.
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

export default Mobile_Sidebar_Developer_Details