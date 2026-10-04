import React from 'react'
import Mobile_Bottom_Navigation from '../Mobile_Bottom_Navigation'

function Mobile_Sidebar_Privacy_Policy({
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


      {/* PRIVACY POLICY CONTENT */}
      <main className="pt-[58px] pb-[85px] px-4">

        <div className="pt-5">

          <h1 className="text-[22px] font-extrabold text-black">
            Privacy Policy
          </h1>

          <p className="mt-2 text-[11px] text-gray-600">
            Your privacy is important to us. This Privacy Policy explains
            how Work Station collects, uses and protects your information.
          </p>


          <section className="mt-6">
            <h2 className="text-[15px] font-bold">
              1. Information We Collect
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              We may collect information that you provide when using our
              website, including your name, phone number, location,
              employment information and other details submitted through
              our job application forms.
            </p>
          </section>


          <section className="mt-6">
            <h2 className="text-[15px] font-bold">
              2. How We Use Your Information
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              Information may be used to provide job search services,
              process applications, communicate with users and improve
              our services.
            </p>
          </section>


          <section className="mt-6">
            <h2 className="text-[15px] font-bold">
              3. Information Sharing
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              Information may be shared with relevant employers or
              recruitment partners when necessary for recruitment and
              employment-related purposes.
            </p>
          </section>


          <section className="mt-6">
            <h2 className="text-[15px] font-bold">
              4. Data Security
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              We take reasonable measures to protect the information
              provided by users from unauthorized access, misuse or
              disclosure.
            </p>
          </section>


          <section className="mt-6">
            <h2 className="text-[15px] font-bold">
              5. User Responsibility
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              Users are responsible for ensuring that the information
              submitted through our website is accurate and up to date.
            </p>
          </section>


          <section className="mt-6">
            <h2 className="text-[15px] font-bold">
              6. Policy Updates
            </h2>

            <p className="mt-2 text-[12px] leading-5 text-gray-700">
              We may update this Privacy Policy from time to time.
              Any changes will be reflected on this page.
            </p>
          </section>


          <div className="mt-8 pb-4">
            <p className="text-[10px] text-gray-500 text-center">
              © Work Station. All rights reserved.
            </p>
          </div>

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

export default Mobile_Sidebar_Privacy_Policy