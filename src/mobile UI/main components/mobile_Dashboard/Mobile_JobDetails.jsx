import React from 'react'

function Mobile_JobDetails({ job, onBack }) {

  if (!job) return null

  return (
    <div className="h-screen bg-[#f3f3f3] flex flex-col overflow-hidden">

      {/* =====================================================
          TOP COMPANY SECTION
      ===================================================== */}

      <div className="
        relative
        w-full
        h-[155px]
        shrink-0
        bg-[#eee0f5]
        flex
        items-center
        justify-center
      ">

        {/* Company Logo */}
        <div className="
          w-[155px]
          h-[140px]
          bg-white
          rounded-[18px]
          flex
          items-center
          justify-center
          p-3
          shadow-sm
        ">

          {job.companyLogo ? (

            <img
              src={job.companyLogo}
              alt={job.companyName}
              className="
                w-full
                h-full
                object-contain
                rounded-[12px]
              "
            />

          ) : (

            <div className="
              w-full
              h-full
              rounded-[18px]
              bg-[#76d64f]
              flex
              items-center
              justify-center
              px-2
            ">

              <span className="
                text-black
                text-[18px]
                font-bold
                text-center
              ">
                {job.companyName || 'Company'}
              </span>

            </div>

          )}

        </div>


        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="
            absolute
            top-2
            left-2
            bg-black
            text-white
            text-[11px]
            px-3
            py-1
            rounded-full
          "
        >
          ← Back
        </button>


        {/* Posted Date */}
        <span className="
          absolute
          top-2
          right-2
          bg-white
          rounded-full
          px-3
          py-1
          text-[9px]
          text-gray-700
        ">
          {job.postedDate}
        </span>

      </div>


      {/* =====================================================
          SCROLLABLE MAIN CONTENT
      ===================================================== */}

      <div className="
        flex-1
        overflow-y-auto
        px-3
        pb-28
        scrollbar-hide
      ">

        {/* =====================================================
            JOB TITLE
        ===================================================== */}

        <div className="mt-3">

          <h1 className="
            text-[20px]
            font-bold
            leading-6
            text-black
          ">
            {job.jobTitle}
          </h1>

          <p className="
            mt-1
            text-[11px]
            text-gray-600
          ">
            {job.companyName}
          </p>

        </div>


        {/* =====================================================
            LOCATION
        ===================================================== */}

        <div className="
          mt-3
          flex
          items-center
          gap-1
        ">

          <span className="text-red-500 text-[13px]">
            ●
          </span>

          <span className="
            text-[10px]
            font-medium
            text-black
          ">
            {job.location}
          </span>

        </div>


        {/* =====================================================
            SALARY + EXPERIENCE
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          border
          border-yellow-300
          rounded-[10px]
          p-3
          flex
        ">

          {/* Salary */}
          <div className="
            w-1/2
            pr-2
            border-r
            border-yellow-300
          ">

            <p className="
              text-[8px]
              text-gray-500
            ">
              Salary
            </p>

            <p className="
              mt-1
              text-[13px]
              font-bold
              text-[#00c928]
            ">
              {job.salary}
            </p>

          </div>


          {/* Experience */}
          <div className="w-1/2 pl-3">

            <p className="
              text-[8px]
              text-gray-500
            ">
              Experience
            </p>

            <p className="
              mt-1
              text-[11px]
              font-semibold
              text-black
            ">
              {job.workExperience}
            </p>

          </div>

        </div>


        {/* =====================================================
            BASIC JOB INFORMATION
        ===================================================== */}

        <div className="
          mt-4
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
            mb-3
          ">
            Job Information
          </h2>


          {/* Company */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Company
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
              text-right
            ">
              {job.companyName}
            </span>

          </div>


          {/* Job Order */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Job Order
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.jobOrder}
            </span>

          </div>


          {/* Fixed Salary */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Fixed Salary
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.fixedSalary}
            </span>

          </div>


          {/* Incentives */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Incentives
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
              text-right
            ">
              {job.incentives}
            </span>

          </div>


          {/* Working Days */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Working Days
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.workingDays}
            </span>

          </div>


          {/* Office Timing */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Office Timing
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
              text-right
            ">
              {job.officeTiming}
            </span>

          </div>


          {/* Shift */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Shift
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.sfift}
            </span>

          </div>


          {/* Age */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Age Limit
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.ageLimit}
            </span>

          </div>


          {/* Gender */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Gender
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.gender}
            </span>

          </div>


          {/* Employment */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Employment Type
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.employmentType}
            </span>

          </div>


          {/* Work Mode */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Work Mode
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.workMode}
            </span>

          </div>


          {/* Openings */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Number of Openings
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.numberOfOpenings}
            </span>

          </div>


          {/* Industry */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Industry
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
              text-right
            ">
              {job.industryType}
            </span>

          </div>


          {/* Qualification */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
          ">

            <span className="text-[9px] text-gray-500">
              Qualification
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
              text-right
            ">
              {job.educationQualification}
            </span>

          </div>

        </div>


        {/* =====================================================
            INCENTIVE DETAILS
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Incentive Details
          </h2>

          <p className="
            mt-2
            text-[9px]
            leading-4
            text-gray-600
          ">
            {job.incentiveDetails}
          </p>

        </div>


        {/* =====================================================
            LANGUAGES
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Languages Required
          </h2>

          <div className="
            mt-2
            flex
            flex-wrap
            gap-2
          ">

            {job.languagesRequired?.map((language, index) => (

              <span
                key={index}
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-yellow-100
                  text-[9px]
                  text-yellow-700
                  font-medium
                "
              >
                {language}
              </span>

            ))}

          </div>

        </div>


        {/* =====================================================
            JOB DESCRIPTION
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Job Description
          </h2>

          <p className="
            mt-2
            text-[9px]
            leading-4
            text-gray-600
          ">
            {job.shortDescription}
          </p>

        </div>


        {/* =====================================================
            REQUIREMENTS
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Requirements
          </h2>

          <div className="mt-2 space-y-2">

            {job.requirements?.map((requirement, index) => (

              <div
                key={index}
                className="flex gap-2"
              >

                <span className="
                  text-green-500
                  text-[10px]
                ">
                  ✓
                </span>

                <p className="
                  text-[9px]
                  leading-4
                  text-gray-600
                ">
                  {requirement}
                </p>

              </div>

            ))}

          </div>

        </div>


        {/* =====================================================
            ROLES & RESPONSIBILITIES
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Roles & Responsibilities
          </h2>

          <div className="mt-2 space-y-2">

            {job.rolesAndResponsibilites?.map(
              (responsibility, index) => (

                <div
                  key={index}
                  className="flex gap-2"
                >

                  <span className="
                    text-blue-500
                    text-[10px]
                  ">
                    •
                  </span>

                  <p className="
                    text-[9px]
                    leading-4
                    text-gray-600
                  ">
                    {responsibility}
                  </p>

                </div>

              )
            )}

          </div>

        </div>


        {/* =====================================================
            REQUIRED SKILLS
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Skills Required
          </h2>

          <div className="
            mt-2
            flex
            flex-wrap
            gap-2
          ">

            {job.requiredSkills?.map((skill, index) => (

              <span
                key={index}
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-yellow-100
                  text-[9px]
                  text-yellow-700
                  font-medium
                "
              >
                {skill}
              </span>

            ))}

          </div>

        </div>


        {/* =====================================================
            BENEFITS
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Benefits
          </h2>

          <div className="
            mt-2
            flex
            flex-wrap
            gap-2
          ">

            {job.benefits?.map((benefit, index) => (

              <span
                key={index}
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-green-100
                  text-[9px]
                  text-green-700
                  font-medium
                "
              >
                {benefit}
              </span>

            ))}

          </div>

        </div>


        {/* =====================================================
            CATEGORY + POSTED
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <div className="
            flex
            justify-between
            gap-3
          ">

            <div>

              <p className="
                text-[8px]
                text-gray-500
              ">
                Category
              </p>

              <p className="
                mt-1
                text-[10px]
                font-semibold
                text-black
              ">
                {job.category}
              </p>

            </div>


            <div className="text-right">

              <p className="
                text-[8px]
                text-gray-500
              ">
                Posted
              </p>

              <p className="
                mt-1
                text-[10px]
                font-semibold
                text-black
              ">
                {job.postedDate}
              </p>

            </div>

          </div>

        </div>


        {/* =====================================================
            DIRECT APPLY / HR
        ===================================================== */}

        <div className="
          mt-3
          bg-white
          rounded-[15px]
          p-3
        ">

          <h2 className="
            text-[13px]
            font-bold
            text-black
          ">
            Application Information
          </h2>


          {/* Direct Apply */}
          <div className="
            mt-2
            flex
            justify-between
            gap-3
            py-1.5
            border-b
            border-gray-100
          ">

            <span className="text-[9px] text-gray-500">
              Direct Apply
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-green-600
            ">
              {job.directApply ? 'Available' : 'Not Available'}
            </span>

          </div>


          {/* HR Phone */}
          <div className="
            flex
            justify-between
            gap-3
            py-1.5
          ">

            <span className="text-[9px] text-gray-500">
              HR Contact
            </span>

            <span className="
              text-[9px]
              font-semibold
              text-black
            ">
              {job.hrPhoneNo}
            </span>

          </div>

        </div>


        {/* Bottom spacing for fixed buttons */}
        <div className="h-6" />

      </div>


      {/* =====================================================
          FIXED BOTTOM LOCATION + APPLY
      ===================================================== */}

      <div className="
        fixed
        bottom-0
        left-0
        right-0
        z-50
        bg-white
        border-t
        border-gray-200
        px-3
        py-2
        shadow-[0_-4px_12px_rgba(0,0,0,0.08)]
      ">

        <div className="flex gap-2">

          {/* LOCATION BUTTON */}
          <button
            type="button"
            onClick={() => {

              if (job.googleMapLink) {
                window.open(
                  job.googleMapLink,
                  '_blank',
                  'noopener,noreferrer'
                )
              }

            }}
            className="
              flex-1
              h-[42px]
              rounded-full
              bg-yellow-300
              text-[13px]
              font-semibold
              text-black
              active:scale-[0.98]
              transition-transform
            "
          >
            📍 Location
          </button>


          {/* APPLY BUTTON */}
          <button
            type="button"
            onClick={() => {
              console.log('Apply clicked:', job)
            }}
            className="
              flex-1
              h-[42px]
              rounded-full
              bg-[#76d64f]
              text-[14px]
              font-bold
              text-black
              active:scale-[0.98]
              transition-transform
            "
          >
            Apply Now
          </button>

        </div>

      </div>

    </div>
  )
}

export default Mobile_JobDetails