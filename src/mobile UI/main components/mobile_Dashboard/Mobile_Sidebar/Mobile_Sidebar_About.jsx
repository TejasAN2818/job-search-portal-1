import React from 'react'
import Mobile_Bottom_Navigation from '../Mobile_Bottom_Navigation'

function Mobile_Sidebar_About({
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
            About Work Station
          </h1>

          <p className="mt-3 text-[12px] leading-5 text-gray-700">
            Work Station is a job search platform designed to help
            job seekers discover employment opportunities and connect
            with suitable employers.
          </p>


          <section className="mt-6">

            <h2 className="text-[15px] font-bold">
              Our Purpose
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              Our goal is to make the job searching process simple,
              convenient and accessible for job seekers.
            </p>

          </section>


          <section className="mt-6">

            <h2 className="text-[15px] font-bold">
              Job Opportunities
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              Users can explore job opportunities based on designation,
              location, salary, experience and other available job
              requirements.
            </p>

          </section>


          <section className="mt-6">

            <h2 className="text-[15px] font-bold">
              For Job Seekers
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              Work Station helps candidates discover relevant jobs and
              submit applications to available opportunities.
            </p>

          </section>


          <section className="mt-6">

            <h2 className="text-[15px] font-bold">
              Our Vision
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              We aim to create a simple and useful platform that connects
              job seekers with employment opportunities.
            </p>

          </section>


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

export default Mobile_Sidebar_About