import React, { useState } from 'react'

function Mobile_ProfileHeader({
  profileData = {},
  setProfileData,
  onBack,
  onEdit,
}) {

  const [showEditPopup, setShowEditPopup] =
    useState(false)

  const [editData, setEditData] = useState({
    name: profileData.name || '',
    phoneNo: profileData.phoneNo || '',
    currentLocation:
      profileData.currentLocation || '',
    jobRole: profileData.jobRole || '',
    gender: profileData.gender || '',
  })


  // =================================================
  // OPEN EDIT POPUP
  // =================================================

  const handleEdit = () => {

    setEditData({
      name: profileData.name || '',
      phoneNo: profileData.phoneNo || '',
      currentLocation:
        profileData.currentLocation || '',
      jobRole: profileData.jobRole || '',
      gender: profileData.gender || '',
    })

    setShowEditPopup(true)

    if (typeof onEdit === 'function') {
      onEdit()
    }
  }


  // =================================================
  // INPUT CHANGE
  // =================================================

  const handleChange = (field, value) => {

    setEditData(prev => ({
      ...prev,
      [field]: value,
    }))

  }


  // =================================================
  // SAVE
  // =================================================

  const handleSave = () => {

    if (typeof setProfileData === 'function') {

      setProfileData(prev => ({
        ...prev,
        name: editData.name,
        phoneNo: editData.phoneNo,
        currentLocation:
          editData.currentLocation,
        jobRole: editData.jobRole,
        gender: editData.gender,
      }))

    }

    setShowEditPopup(false)
  }


  return (

    <header className="w-full">

      {/* =================================================
          BACK
      ================================================= */}

      <button
        type="button"
        onClick={onBack}
        className="
          inline-flex
          items-center
          h-[28px]
          px-[12px]
          rounded-full
          bg-[#76d64f]
          text-black
          text-[13px]
          font-medium
          leading-none
          active:scale-95
          transition-transform
        "
      >

        <span className="mr-[4px] text-[12px]">
          &lt;
        </span>

        Back

      </button>


      {/* =================================================
          PROFILE INFORMATION
      ================================================= */}

      <div
        className="
          mt-[9px]
          flex
          items-center
          px-[14px]
        "
      >

        {/* =================================================
            PROFILE PHOTO
        ================================================= */}

        <div
          className="
            relative
            w-[86px]
            h-[86px]
            shrink-0
            rounded-full
            border-[3px]
            border-[#d6a62e]
            bg-[#cfd2d4]
            flex
            items-center
            justify-center
            overflow-hidden
          "
        >

          {/* HEAD */}

          <div
            className="
              absolute
              top-[16px]
              left-1/2
              -translate-x-1/2
              w-[25px]
              h-[25px]
              rounded-full
              bg-white
            "
          />


          {/* BODY */}

          <div
            className="
              absolute
              bottom-[9px]
              left-1/2
              -translate-x-1/2
              w-[52px]
              h-[31px]
              rounded-t-full
              bg-white
            "
          />

        </div>


        {/* =================================================
            DETAILS
        ================================================= */}

        <div
          className="
            ml-[16px]
            min-w-0
            flex-1
          "
        >

          {/* NAME */}

          <h1
            className="
              truncate
              text-[21px]
              leading-[22px]
              font-bold
              text-black
            "
          >
            {profileData.name || 'Your Name'}
          </h1>


          {/* PHONE */}

          <p
            className="
              mt-[1px]
              truncate
              text-[17px]
              leading-[19px]
              font-medium
              text-black
            "
          >
            {profileData.phoneNo || 'Phone Number'}
          </p>


          {/* DESIGNATION */}

          <div
            className="
              mt-[5px]
              flex
              items-center
              min-w-0
            "
          >

            <span
              className="
                shrink-0
                text-[10px]
                leading-[12px]
                text-gray-700
              "
            >
              Designation:
            </span>

            <span
              className="
                ml-[7px]
                truncate
                text-[10px]
                leading-[12px]
                text-black
              "
            >
              {profileData.jobRole || 'Not added'}
            </span>

          </div>


          {/* LOCATION */}

          <div
            className="
              mt-[3px]
              flex
              items-center
              min-w-0
            "
          >

            <span
              className="
                shrink-0
                text-[10px]
                leading-[12px]
                text-gray-700
              "
            >
              Location:
            </span>

            <span
              className="
                ml-[7px]
                truncate
                text-[10px]
                leading-[12px]
                text-black
              "
            >
              {profileData.currentLocation || 'Not added'}
            </span>

          </div>

        </div>


        {/* =================================================
            EDIT BUTTON
        ================================================= */}

        <button
          type="button"
          onClick={handleEdit}
          aria-label="Edit profile"
          className="
            ml-[8px]
            shrink-0
            w-[32px]
            h-[32px]
            rounded-full
            bg-white
            flex
            items-center
            justify-center
            text-black
            active:scale-90
            transition-transform
          "
        >

          <svg
            viewBox="0 0 32 32"
            className="w-[24px] h-[24px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >

            <rect
              x="4"
              y="7"
              width="18"
              height="19"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.8"
            />

            <path
              d="M8 12H18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <path
              d="M8 16H15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <path
              d="M8 20H13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <path
              d="
                M18.5 22.5
                L20 17.8
                L26.2 11.6
                L29 14.4
                L22.8 20.6
                L18.5 22.5Z
              "
              fill="white"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />

            <path
              d="M24.8 13L27.6 15.8"
              stroke="currentColor"
              strokeWidth="1.5"
            />

          </svg>

        </button>

      </div>


      {/* =================================================
          EDIT PROFILE POPUP
      ================================================= */}

      {showEditPopup && (

        <div
          className="
            fixed
            inset-0
            z-[300]
            flex
            items-end
            justify-center
            bg-black/40
            px-[10px]
            pb-[10px]
          "
        >

          <div
            className="
              w-full
              max-w-[500px]
              rounded-[24px]
              bg-white
              shadow-2xl
              overflow-hidden
              animate-profile-slide-up
            "
          >

            {/* =================================================
                POPUP HEADER
            ================================================= */}

            <div
              className="
                flex
                items-center
                justify-between
                px-[18px]
                py-[15px]
                border-b
                border-gray-100
              "
            >

              <div>

                <h2
                  className="
                    text-[18px]
                    font-bold
                    text-black
                  "
                >
                  Edit Profile
                </h2>

                <p
                  className="
                    mt-[2px]
                    text-[11px]
                    text-gray-500
                  "
                >
                  Update your basic information
                </p>

              </div>


              {/* CLOSE */}

              <button
                type="button"
                onClick={() =>
                  setShowEditPopup(false)
                }
                className="
                  w-[32px]
                  h-[32px]
                  rounded-full
                  bg-gray-100
                  flex
                  items-center
                  justify-center
                  text-gray-700
                  text-[18px]
                  active:scale-90
                  transition-transform
                "
              >
                ×
              </button>

            </div>


            {/* =================================================
                FORM
            ================================================= */}

            <div
              className="
                max-h-[65vh]
                overflow-y-auto
                px-[18px]
                py-[16px]
              "
            >

              {/* NAME */}

              <div className="mb-[13px]">

                <label
                  className="
                    block
                    mb-[5px]
                    text-[12px]
                    font-semibold
                    text-gray-700
                  "
                >
                  Name
                </label>

                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) =>
                    handleChange(
                      'name',
                      e.target.value
                    )
                  }
                  placeholder="Enter your name"
                  className="
                    w-full
                    h-[43px]
                    rounded-[11px]
                    border
                    border-gray-200
                    bg-gray-50
                    px-[12px]
                    text-[13px]
                    text-black
                    outline-none
                    focus:border-[#76d64f]
                    focus:bg-white
                  "
                />

              </div>


              {/* PHONE */}

              <div className="mb-[13px]">

                <label
                  className="
                    block
                    mb-[5px]
                    text-[12px]
                    font-semibold
                    text-gray-700
                  "
                >
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={editData.phoneNo}
                  onChange={(e) =>
                    handleChange(
                      'phoneNo',
                      e.target.value
                    )
                  }
                  placeholder="Enter phone number"
                  className="
                    w-full
                    h-[43px]
                    rounded-[11px]
                    border
                    border-gray-200
                    bg-gray-50
                    px-[12px]
                    text-[13px]
                    text-black
                    outline-none
                    focus:border-[#76d64f]
                    focus:bg-white
                  "
                />

              </div>


              {/* LOCATION */}

              <div className="mb-[13px]">

                <label
                  className="
                    block
                    mb-[5px]
                    text-[12px]
                    font-semibold
                    text-gray-700
                  "
                >
                  Location
                </label>

                <input
                  type="text"
                  value={editData.currentLocation}
                  onChange={(e) =>
                    handleChange(
                      'currentLocation',
                      e.target.value
                    )
                  }
                  placeholder="Enter current location"
                  className="
                    w-full
                    h-[43px]
                    rounded-[11px]
                    border
                    border-gray-200
                    bg-gray-50
                    px-[12px]
                    text-[13px]
                    text-black
                    outline-none
                    focus:border-[#76d64f]
                    focus:bg-white
                  "
                />

              </div>


              {/* DESIGNATION */}

              <div className="mb-[13px]">

                <label
                  className="
                    block
                    mb-[5px]
                    text-[12px]
                    font-semibold
                    text-gray-700
                  "
                >
                  Designation
                </label>

                <input
                  type="text"
                  value={editData.jobRole}
                  onChange={(e) =>
                    handleChange(
                      'jobRole',
                      e.target.value
                    )
                  }
                  placeholder="Enter designation"
                  className="
                    w-full
                    h-[43px]
                    rounded-[11px]
                    border
                    border-gray-200
                    bg-gray-50
                    px-[12px]
                    text-[13px]
                    text-black
                    outline-none
                    focus:border-[#76d64f]
                    focus:bg-white
                  "
                />

              </div>


              {/* GENDER */}

              <div className="mb-[5px]">

                <label
                  className="
                    block
                    mb-[7px]
                    text-[12px]
                    font-semibold
                    text-gray-700
                  "
                >
                  Gender
                </label>

                <div
                  className="
                    grid
                    grid-cols-3
                    gap-[8px]
                  "
                >

                  {[
                    'Male',
                    'Female',
                    'Other',
                  ].map((gender) => (

                    <button
                      key={gender}
                      type="button"
                      onClick={() =>
                        handleChange(
                          'gender',
                          gender
                        )
                      }
                      className={`
                        h-[40px]
                        rounded-[10px]
                        border
                        text-[12px]
                        font-medium
                        transition-all
                        ${
                          editData.gender === gender
                            ? 'border-[#76d64f] bg-[#76d64f] text-black'
                            : 'border-gray-200 bg-gray-50 text-gray-600'
                        }
                      `}
                    >
                      {gender}
                    </button>

                  ))}

                </div>

              </div>

            </div>


            {/* =================================================
                SAVE BUTTON
            ================================================= */}

            <div
              className="
                px-[18px]
                pb-[18px]
                pt-[8px]
                bg-white
                border-t
                border-gray-100
              "
            >

              <button
                type="button"
                onClick={handleSave}
                className="
                  w-full
                  h-[45px]
                  rounded-[12px]
                  bg-[#76d64f]
                  text-black
                  text-[14px]
                  font-bold
                  active:scale-[0.98]
                  transition-transform
                "
              >
                Save Changes
              </button>

            </div>

          </div>

        </div>

      )}

    </header>

  )
}

export default Mobile_ProfileHeader