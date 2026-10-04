import React from 'react'

import ownerImage from '../../../../images/owner_image/owner image.jpg'
import Mobile_Bottom_Navigation from '../Mobile_Bottom_Navigation'




function Mobile_Sidebar_Home({
  onMenuClick,
  onJobsClick,
  onProfileClick,
}) {

  return (

    <div className="w-full min-h-screen bg-[#fffde8] text-black">


      {/* =====================================================
          FIXED HEADER
      ===================================================== */}

      <header className="fixed top-0 left-0 right-0 z-[100] w-full bg-yellow-400">

        <div className="h-[58px] px-3 flex items-center justify-between">

          {/* Left Section */}

          <div className="flex items-center gap-3">


            {/* =================================================
                MENU BUTTON
                TEMPORARILY DISABLED
            ================================================= */}

            <button
              type="button"
              onClick={onMenuClick}

              className="
                w-9
                h-9
                bg-black
                rounded-lg
                flex
                flex-col
                items-center
                justify-center
                gap-[4px]
               
              "
            >

              <span className="w-5 h-[2px] bg-white rounded-full" />

              <span className="w-5 h-[2px] bg-white rounded-full" />

              <span className="w-5 h-[2px] bg-white rounded-full" />

            </button>


            {/* =================================================
                WEBSITE NAME
            ================================================= */}

            <div className="leading-none">

              <h1 className="text-[17px] font-extrabold text-black">
                Work Station
              </h1>

              <p className="mt-[3px] text-[7px] font-medium text-black">
                Find your Dream Job
              </p>

            </div>

          </div>

        </div>

      </header>


      {/* =====================================================
          HOME PAGE CONTENT
          pt-[58px] = space for fixed header
      ===================================================== */}

      <main className="pt-[58px] pb-10">


        {/* =====================================================
            OWNER IMAGE
        ===================================================== */}

        <div className="w-full bg-white">

          <img
            src={ownerImage}
            alt="Work Station Founder"
            className="
              block
              w-full
              aspect-[16/9]
              object-cover
            "
          />

        </div>


        {/* =====================================================
            WELCOME
        ===================================================== */}

        <section className="px-4 pt-6">

          <p
            className="
              text-[11px]
              font-bold
              uppercase
              tracking-[1.5px]
              text-[#1475b5]
            "
          >
            Welcome to Work Station
          </p>


          <h1
            className="
              mt-2
              text-[25px]
              leading-[31px]
              font-extrabold
              text-black
            "
          >
            Find the right job.
            <br />
            Build your career.
          </h1>


          <p
            className="
              mt-3
              text-[13px]
              leading-[21px]
              text-gray-600
            "
          >
            Work Station is a job-search platform created
            to make finding the right employment opportunity
            simple, fast and accessible for everyone.
          </p>

        </section>


        {/* =====================================================
            ABOUT THE FOUNDER
        ===================================================== */}

        <section className="px-4 mt-6">

          <div
            className="
              bg-white
              rounded-[18px]
              border
              border-yellow-200
              p-4
              shadow-sm
            "
          >

            <div
              className="
                inline-flex
                items-center
                px-3
                py-1
                rounded-full
                bg-[#fff36b]
                text-[10px]
                font-bold
                text-black
              "
            >
              ABOUT THE FOUNDER
            </div>


            <h2
              className="
                mt-3
                text-[19px]
                leading-[25px]
                font-bold
                text-black
              "
            >
              Built with a vision to connect
              people with opportunities
            </h2>


            <p
              className="
                mt-3
                text-[13px]
                leading-[21px]
                text-gray-600
              "
            >
              Work Station was created with the goal of
              making the job-search process easier for
              candidates and more accessible to employers.
            </p>


            <p
              className="
                mt-3
                text-[13px]
                leading-[21px]
                text-gray-600
              "
            >
              The platform focuses on helping job seekers
              discover relevant opportunities based on
              designation, location, experience and other
              important job requirements.
            </p>

          </div>

        </section>


        {/* =====================================================
            WHAT IS WORK STATION
        ===================================================== */}

        <section className="px-4 mt-6">

          <h2
            className="
              text-[20px]
              font-extrabold
              text-black
            "
          >
            What is Work Station?
          </h2>


          <p
            className="
              mt-2
              text-[13px]
              leading-[21px]
              text-gray-600
            "
          >
            Work Station is designed as a simple platform
            where job seekers can explore available jobs
            and connect with opportunities that match their
            profile.
          </p>

        </section>


        {/* =====================================================
            HOW WORK STATION WORKS
        ===================================================== */}

        <section className="px-4 mt-6">

          <h2
            className="
              text-[20px]
              font-extrabold
              text-black
            "
          >
            How Work Station Works
          </h2>


          <div className="mt-4 space-y-3">


            {/* STEP 1 */}

            <div
              className="
                bg-white
                rounded-[16px]
                p-4
                border
                border-gray-100
                flex
                gap-3
              "
            >

              <div
                className="
                  w-[38px]
                  h-[38px]
                  shrink-0
                  rounded-full
                  bg-[#1475b5]
                  flex
                  items-center
                  justify-center
                  text-white
                  text-[13px]
                  font-bold
                "
              >
                1
              </div>


              <div>

                <h3
                  className="
                    text-[14px]
                    font-bold
                    text-black
                  "
                >
                  Create Your Profile
                </h3>

                <p
                  className="
                    mt-1
                    text-[12px]
                    leading-[18px]
                    text-gray-500
                  "
                >
                  Add your basic details, experience,
                  education, skills and job preferences.
                </p>

              </div>

            </div>


            {/* STEP 2 */}

            <div
              className="
                bg-white
                rounded-[16px]
                p-4
                border
                border-gray-100
                flex
                gap-3
              "
            >

              <div
                className="
                  w-[38px]
                  h-[38px]
                  shrink-0
                  rounded-full
                  bg-[#1475b5]
                  flex
                  items-center
                  justify-center
                  text-white
                  text-[13px]
                  font-bold
                "
              >
                2
              </div>


              <div>

                <h3
                  className="
                    text-[14px]
                    font-bold
                    text-black
                  "
                >
                  Explore Jobs
                </h3>

                <p
                  className="
                    mt-1
                    text-[12px]
                    leading-[18px]
                    text-gray-500
                  "
                >
                  Browse job opportunities based on your
                  preferred location, designation and
                  requirements.
                </p>

              </div>

            </div>


            {/* STEP 3 */}

            <div
              className="
                bg-white
                rounded-[16px]
                p-4
                border
                border-gray-100
                flex
                gap-3
              "
            >

              <div
                className="
                  w-[38px]
                  h-[38px]
                  shrink-0
                  rounded-full
                  bg-[#1475b5]
                  flex
                  items-center
                  justify-center
                  text-white
                  text-[13px]
                  font-bold
                "
              >
                3
              </div>


              <div>

                <h3
                  className="
                    text-[14px]
                    font-bold
                    text-black
                  "
                >
                  Apply for Jobs
                </h3>

                <p
                  className="
                    mt-1
                    text-[12px]
                    leading-[18px]
                    text-gray-500
                  "
                >
                  Find an opportunity that matches your
                  profile and apply directly.
                </p>

              </div>

            </div>


            {/* STEP 4 */}

            <div
              className="
                bg-white
                rounded-[16px]
                p-4
                border
                border-gray-100
                flex
                gap-3
              "
            >

              <div
                className="
                  w-[38px]
                  h-[38px]
                  shrink-0
                  rounded-full
                  bg-[#1475b5]
                  flex
                  items-center
                  justify-center
                  text-white
                  text-[13px]
                  font-bold
                "
              >
                4
              </div>


              <div>

                <h3
                  className="
                    text-[14px]
                    font-bold
                    text-black
                  "
                >
                  Connect with Employers
                </h3>

                <p
                  className="
                    mt-1
                    text-[12px]
                    leading-[18px]
                    text-gray-500
                  "
                >
                  Move one step closer to your next career
                  opportunity.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            FOR JOB SEEKERS
        ===================================================== */}

        <section className="px-4 mt-6">

          <div
            className="
              rounded-[18px]
              bg-yellow-400
              p-5
            "
          >

            <h2
              className="
                text-[20px]
                font-extrabold
                text-black
              "
            >
              For Job Seekers
            </h2>


            <p
              className="
                mt-2
                text-[13px]
                leading-[21px]
                text-black/70
              "
            >
              Build your profile once and explore jobs that
              match your career goals, experience and
              preferred location.
            </p>


            <div className="mt-4 space-y-2">

              <div className="flex items-center gap-2">
                <span className="text-[16px]">✓</span>

                <span className="text-[12px] font-semibold">
                  Search for relevant jobs
                </span>
              </div>


              <div className="flex items-center gap-2">
                <span className="text-[16px]">✓</span>

                <span className="text-[12px] font-semibold">
                  Maintain your profile
                </span>
              </div>


              <div className="flex items-center gap-2">
                <span className="text-[16px]">✓</span>

                <span className="text-[12px] font-semibold">
                  Apply for suitable opportunities
                </span>
              </div>


              <div className="flex items-center gap-2">
                <span className="text-[16px]">✓</span>

                <span className="text-[12px] font-semibold">
                  Discover new career opportunities
                </span>
              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            FOR EMPLOYERS
        ===================================================== */}

        <section className="px-4 mt-5">

          <div
            className="
              bg-white
              rounded-[18px]
              border
              border-gray-200
              p-5
            "
          >

            <h2
              className="
                text-[20px]
                font-extrabold
                text-black
              "
            >
              For Employers
            </h2>


            <p
              className="
                mt-2
                text-[13px]
                leading-[21px]
                text-gray-600
              "
            >
              Employers can use Work Station to reach
              candidates and share employment opportunities
              with suitable job seekers.
            </p>


            <div className="mt-4 grid grid-cols-2 gap-2">

              <div className="rounded-[12px] bg-[#fffde8] p-3">

                <p className="text-[12px] font-bold">
                  Job Posting
                </p>

                <p className="mt-1 text-[10px] text-gray-500">
                  Share available positions.
                </p>

              </div>


              <div className="rounded-[12px] bg-[#fffde8] p-3">

                <p className="text-[12px] font-bold">
                  Candidate Reach
                </p>

                <p className="mt-1 text-[10px] text-gray-500">
                  Connect with suitable candidates.
                </p>

              </div>


              <div className="rounded-[12px] bg-[#fffde8] p-3">

                <p className="text-[12px] font-bold">
                  Better Matching
                </p>

                <p className="mt-1 text-[10px] text-gray-500">
                  Find candidates based on requirements.
                </p>

              </div>


              <div className="rounded-[12px] bg-[#fffde8] p-3">

                <p className="text-[12px] font-bold">
                  Simple Process
                </p>

                <p className="mt-1 text-[10px] text-gray-500">
                  Keep hiring simple and accessible.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            OUR PURPOSE
        ===================================================== */}

        <section className="px-4 mt-6">

          <div
            className="
              bg-[#1475b5]
              rounded-[20px]
              px-5
              py-6
              text-white
            "
          >

            <p
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[1.5px]
                text-[#9ed9f5]
              "
            >
              Our Purpose
            </p>


            <h2
              className="
                mt-2
                text-[21px]
                leading-[28px]
                font-extrabold
              "
            >
              Connecting people with
              better opportunities.
            </h2>


            <p
              className="
                mt-3
                text-[12px]
                leading-[20px]
                text-white/80
              "
            >
              We believe that finding a job should be
              straightforward. Work Station is built to
              bring job seekers and employers together
              through a simple and easy-to-use platform.
            </p>

          </div>

        </section>


        {/* =====================================================
            FOOTER
        ===================================================== */}

        <section className="px-4 mt-7">

          <div
            className="
              border-t
              border-gray-200
              pt-5
              text-center
            "
          >

            <h3
              className="
                text-[16px]
                font-extrabold
                text-black
              "
            >
              Work Station
            </h3>


            <p
              className="
                mt-1
                text-[11px]
                text-gray-500
              "
            >
              Your journey to the right opportunity starts here.
            </p>


            <p
              className="
                mt-4
                text-[9px]
                text-gray-400
              "
            >
              © {new Date().getFullYear()} Work Station.
              All rights reserved.
            </p>

          </div>

        </section>


      </main>
      
      <Mobile_Bottom_Navigation
  activeTab="home"
  onHomeClick={() => {}}
  onJobsClick={onJobsClick}
  onProfileClick={onProfileClick}
/>

    </div>
  )
}


export default Mobile_Sidebar_Home