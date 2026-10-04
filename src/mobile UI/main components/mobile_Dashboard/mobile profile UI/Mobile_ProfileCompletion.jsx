import React from 'react'


function Mobile_ProfileCompletion({
  completion = 0,
  profileData = {},
  onCardClick,
}) {


  // =====================================================
  // PERSONAL
  // =====================================================

  const hasPersonalDetails =
    !!(
      profileData.dateOfBirth ||
      profileData.maritalStatus ||
      profileData.emailId
    )


  // =====================================================
  // CAREER
  // =====================================================

  const hasCareerPreference =
    !!(
      profileData.expectedSalary ||
      profileData.preferredJobLocation ||
      profileData.preferredIndustry ||
      profileData.preferredDesignation ||
      profileData.fieldWork
    )


  // =====================================================
  // LANGUAGE
  // =====================================================

  const hasLanguages =
    !!(
      profileData.motherLanguage ||
      profileData.languages?.length > 0
    )


  // =====================================================
  // EXPERIENCE
  // =====================================================

  const hasExperience =
    !!(
      profileData.totalExperience ||
      profileData.experience1?.designation ||
      profileData.experience1?.companyName ||
      profileData.experience2?.designation ||
      profileData.experience2?.companyName ||
      profileData.experience3?.designation ||
      profileData.experience3?.companyName
    )


  // =====================================================
  // EDUCATION
  // =====================================================

  const hasEducation =
    !!(
      profileData.tenth?.qualification ||
      profileData.tenth?.passoutYear ||
      profileData.tenth?.marks ||
      profileData.tenth?.collegeLocation ||

      profileData.puc?.pucName ||
      profileData.puc?.passoutYear ||
      profileData.puc?.marks ||
      profileData.puc?.collegeLocation ||

      profileData.diploma?.diplomaName ||
      profileData.diploma?.passoutYear ||
      profileData.diploma?.marks ||
      profileData.diploma?.collegeLocation ||

      profileData.degree?.degreeName ||
      profileData.degree?.passoutYear ||
      profileData.degree?.marks ||
      profileData.degree?.collegeLocation ||

      profileData.masters?.mastersName ||
      profileData.masters?.passoutYear ||
      profileData.masters?.marks ||
      profileData.masters?.collegeLocation
    )


  // =====================================================
  // MISSING DETAILS
  // =====================================================

  const getMissingDetails = () => {

    let missing = 0


    const fields = [

      // PERSONAL

      profileData.dateOfBirth,
      profileData.maritalStatus,
      profileData.emailId,


      // CAREER

      profileData.expectedSalary,
      profileData.preferredJobLocation,
      profileData.preferredIndustry,
      profileData.preferredDesignation,
      profileData.fieldWork,


      // LANGUAGE

      profileData.motherLanguage,


      // EXPERIENCE

      profileData.totalExperience,


      // 10TH

      profileData.tenth?.qualification,
      profileData.tenth?.passoutYear,
      profileData.tenth?.marks,
      profileData.tenth?.collegeLocation,


      // PUC

      profileData.puc?.pucName,
      profileData.puc?.passoutYear,
      profileData.puc?.marks,
      profileData.puc?.collegeLocation,


      // DIPLOMA

      profileData.diploma?.diplomaName,
      profileData.diploma?.passoutYear,
      profileData.diploma?.marks,
      profileData.diploma?.collegeLocation,


      // DEGREE

      profileData.degree?.degreeName,
      profileData.degree?.passoutYear,
      profileData.degree?.marks,
      profileData.degree?.collegeLocation,


      // MASTERS

      profileData.masters?.mastersName,
      profileData.masters?.passoutYear,
      profileData.masters?.marks,
      profileData.masters?.collegeLocation,

    ]


    fields.forEach(value => {

      if (
        value === undefined ||
        value === null ||
        String(value).trim() === ''
      ) {

        missing += 1
      }

    })


    // LANGUAGES

    if (
      !profileData.languages?.length
    ) {

      missing += 1
    }


    return missing
  }


  const missingDetails =
    getMissingDetails()


  // =====================================================
  // PERSON ICON
  // =====================================================

  const PersonIcon = () => {

    return (

      <div
        className="
          flex
          flex-col
          items-center
          justify-center
        "
      >

        <div
          className="
            w-[25px]
            h-[25px]
            rounded-full
            bg-black
          "
        />


        <div
          className="
            mt-[3px]
            w-[45px]
            h-[21px]
            rounded-t-[15px]
            bg-black
          "
        />

      </div>
    )
  }


  // =====================================================
  // COMPLETION CARD
  // =====================================================

  const CompletionCard = () => {

    return (

      <button
        type="button"
        onClick={() =>
          onCardClick?.(
            'completion'
          )
        }
        className="
          shrink-0
          w-[122px]
          h-[126px]
          rounded-[18px]
          bg-[#76d64f]
          flex
          flex-col
          items-center
          justify-center
          active:scale-[0.97]
          transition-transform
        "
      >

        <div
          className="
            w-[66px]
            h-[66px]
            rounded-full
            border-[2px]
            border-red-500
            bg-[#fffde8]
            flex
            flex-col
            items-center
            justify-center
          "
        >

          <span
            className="
              text-[16px]
              leading-[17px]
              font-bold
              text-black
            "
          >
            {completion}%
          </span>


          <span
            className="
              text-[8px]
              leading-[10px]
              font-semibold
              text-black
            "
          >
            profile
          </span>


          <span
            className="
              text-[8px]
              leading-[10px]
              font-semibold
              text-black
            "
          >
            completion
          </span>

        </div>


        <span
          className="
            mt-[8px]
            px-[9px]
            py-[5px]
            rounded-full
            bg-[#fff36b]
            text-[8px]
            leading-[9px]
            font-bold
            text-black
            whitespace-nowrap
          "
        >

          {missingDetails > 0
            ? `${missingDetails} details missing`
            : 'Profile complete'}

        </span>

      </button>
    )
  }


  // =====================================================
  // NORMAL CARD
  // =====================================================

  const ProfileCard = ({
    title,
    buttonText,
    section,
    completed,
  }) => {

    return (

      <button
        type="button"
        onClick={() =>
          onCardClick?.(
            section
          )
        }
        className="
          shrink-0
          w-[122px]
          h-[126px]
          rounded-[18px]
          bg-[#76d64f]
          flex
          flex-col
          items-center
          justify-center
          active:scale-[0.97]
          transition-transform
        "
      >

        <PersonIcon />


        <span
          className="
            mt-[6px]
            px-[3px]
            text-[9px]
            leading-[11px]
            font-bold
            text-black
            text-center
          "
        >
          {title}
        </span>


        <span
          className="
            mt-[8px]
            px-[9px]
            py-[5px]
            rounded-full
            bg-[#fff36b]
            text-[8px]
            leading-[9px]
            font-bold
            text-black
            whitespace-nowrap
          "
        >

          {completed
            ? 'Update details'
            : buttonText}

        </span>

      </button>
    )
  }


  // =====================================================
  // RETURN
  // =====================================================

  return (

    <section className="w-full">

      <h2
        className="
          px-[5px]
          mb-[7px]
          text-[17px]
          leading-[20px]
          font-bold
          text-black
        "
      >
        Complete your profile &gt;
      </h2>


      <div
        className="
          flex
          gap-[7px]
          overflow-x-auto
          overflow-y-hidden
          px-[1px]
          pb-[4px]
          snap-x
          snap-mandatory
        "
        style={{
          WebkitOverflowScrolling:
            'touch',
          scrollbarWidth:
            'none',
          msOverflowStyle:
            'none',
        }}
      >

        {/* =================================================
            COMPLETION
        ================================================= */}

        <div
          className="
            snap-start
            shrink-0
          "
        >
          <CompletionCard />
        </div>


        {/* =================================================
            PERSONAL
        ================================================= */}

        <div
          className="
            snap-start
            shrink-0
          "
        >

          <ProfileCard
            title="Personal details"
            buttonText="Update details"
            section="personal"
            completed={
              hasPersonalDetails
            }
          />

        </div>


        {/* =================================================
            CAREER
        ================================================= */}

        <div
          className="
            snap-start
            shrink-0
          "
        >

          <ProfileCard
            title="Career preference"
            buttonText="Update prepared job"
            section="career"
            completed={
              hasCareerPreference
            }
          />

        </div>


        {/* =================================================
            LANGUAGE
        ================================================= */}

        <div
          className="
            snap-start
            shrink-0
          "
        >

          <ProfileCard
            title="Language preference"
            buttonText="Update languages"
            section="language"
            completed={
              hasLanguages
            }
          />

        </div>


        {/* =================================================
            EXPERIENCE
        ================================================= */}

        <div
          className="
            snap-start
            shrink-0
          "
        >

          <ProfileCard
            title="Work experience"
            buttonText="Update your experience"
            section="experience"
            completed={
              hasExperience
            }
          />

        </div>


        {/* =================================================
            EDUCATION
        ================================================= */}

        <div
          className="
            snap-start
            shrink-0
          "
        >

          <ProfileCard
            title="Education"
            buttonText="Update education"
            section="education"
            completed={
              hasEducation
            }
          />

        </div>

      </div>

    </section>
  )
}


export default Mobile_ProfileCompletion