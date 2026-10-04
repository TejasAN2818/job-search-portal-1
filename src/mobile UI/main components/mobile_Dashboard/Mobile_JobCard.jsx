import React from 'react'

function Mobile_JobCard({ job, onJobClick }) {
  return (
    <div
      onClick={() => onJobClick(job)}
      className="
        w-full
        bg-white
        rounded-[18px]
        p-2
        cursor-pointer
        active:scale-[0.99]
        transition-transform
      "
    >

      {/* =====================================================
          TOP SECTION
      ===================================================== */}
      <div className="flex gap-2">

        {/* =========================
            COMPANY LOGO
        ========================= */}
        <div className="relative shrink-0">

          {/* Posted Date */}
          <span
            className="
              absolute
              -top-1
              -left-1
              z-10
              bg-gray-200
              rounded-full
              px-2
              py-[2px]
              text-[8px]
              text-gray-700
              whitespace-nowrap
            "
          >
            {job.postedDate}
          </span>

          {/* Logo */}
          <div
            className="
              w-[78px]
              h-[78px]
              bg-[#76d64f]
              rounded-[17px]
              flex
              items-center
              justify-center
              overflow-hidden
            "
          >

            {job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt={job.companyName}
                className="
                  w-full
                  h-full
                  object-cover
                "
              />
            ) : (
              <div className="text-center px-1">

                <p className="text-[15px] font-semibold text-black leading-4">
                  {job.companyName?.split(' ')[0]}
                </p>

                <p className="text-[10px] text-black mt-1">
                  company
                </p>

              </div>
            )}

          </div>

        </div>


        {/* =====================================================
            JOB INFORMATION
        ===================================================== */}
        <div className="flex-1 min-w-0">

          {/* Job Title */}
          <h2
            className="
              text-[12px]
              font-bold
              text-black
              leading-[15px]
              line-clamp-2
            "
          >
            {job.jobTitle}
          </h2>


          {/* Company */}
          <p
            className="
              mt-[1px]
              text-[9px]
              text-gray-600
              truncate
            "
          >
            {job.companyName}
          </p>


          {/* Salary */}
          <p
            className="
              mt-[2px]
              text-[13px]
              font-bold
              text-[#00d629]
              leading-4
            "
          >
            {job.salary}
          </p>


          {/* Experience + Employment */}
          <div className="flex items-center gap-2 mt-[2px]">

            <span className="text-[9px] text-gray-700">
              {job.workExperience}
            </span>

            <span className="text-[8px] text-gray-400">
              •
            </span>

            <span className="text-[9px] text-gray-700">
              {job.employmentType}
            </span>

          </div>


          {/* Location */}
          <p
            className="
              mt-[2px]
              text-[10px]
              font-semibold
              text-black
              truncate
            "
          >
            📍 {job.location}
          </p>

        </div>

      </div>


      {/* =====================================================
          QUICK INFO
      ===================================================== */}
      <div className="mt-2 flex items-center gap-1">

        {/* Work Mode */}
        <div
          className="
            flex-1
            min-w-0
            h-[24px]
            bg-gray-100
            rounded-full
            flex
            items-center
            justify-center
            px-1
          "
        >
          <span className="text-[8px] text-gray-700 truncate">
            {job.workMode}
          </span>
        </div>


        {/* Shift */}
        <div
          className="
            flex-1
            min-w-0
            h-[24px]
            bg-gray-100
            rounded-full
            flex
            items-center
            justify-center
            px-1
          "
        >
          <span className="text-[8px] text-gray-700 truncate">
            {job.sfift}
          </span>
        </div>


        {/* Openings */}
        <div
          className="
            flex-1
            min-w-0
            h-[24px]
            bg-gray-100
            rounded-full
            flex
            items-center
            justify-center
            px-1
          "
        >
          <span className="text-[8px] text-gray-700 truncate">
            {job.numberOfOpenings} openings
          </span>
        </div>

      </div>


      {/* =====================================================
          BOTTOM BUTTONS
      ===================================================== */}
      <div className="mt-2 flex items-center gap-2">

        {/* LOCATION */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()

            if (job.googleMapLink) {
              window.open(
                job.googleMapLink,
                '_blank',
                'noopener,noreferrer'
              )
            }
          }}
          className="
            h-[29px]
            px-3
            rounded-full
            bg-yellow-200
            text-[14px]
            text-black
            whitespace-nowrap
            active:scale-95
          "
        >
          Location
        </button>


        {/* APPLY */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()

            console.log('Apply clicked:', job)

            // Apply logic will be added here
          }}
          className="
            flex-1
            h-[29px]
            rounded-full
            bg-[#76d64f]
            text-[16px]
            font-medium
            text-black
            active:scale-95
          "
        >
          Apply
        </button>

      </div>

    </div>
  )
}

export default Mobile_JobCard