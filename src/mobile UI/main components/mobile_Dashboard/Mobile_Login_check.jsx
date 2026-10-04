import React, { useState } from 'react'

import {
  getProfileData,
  saveProfileData,
} from '../../../inputs/overall/Profile_Storage'


function Mobile_Login_check({ onComplete }) {

  const existingProfile =
    getProfileData()


  const [name, setName] =
    useState(
      existingProfile?.name || ''
    )

  const [phoneNo, setPhoneNo] =
    useState(
      existingProfile?.phoneNo || ''
    )

  const [currentLocation, setCurrentLocation] =
    useState(
      existingProfile?.currentLocation || ''
    )

  const [jobRole, setJobRole] =
    useState(
      existingProfile?.jobRole || ''
    )

  const [gender, setGender] =
    useState(
      existingProfile?.gender || ''
    )


  const [error, setError] =
    useState('')


  // ============================================================
  // PHONE CHANGE
  // ============================================================

  const handlePhoneChange = (e) => {

    const value =
      e.target.value
        .replace(/\D/g, '')
        .slice(0, 10)

    setPhoneNo(value)

    setError('')
  }


  // ============================================================
  // SUBMIT
  // ============================================================

  const handleSubmit = (e) => {

    e.preventDefault()


    const cleanName =
      name.trim()

    const cleanPhone =
      phoneNo.trim()

    const cleanLocation =
      currentLocation.trim()

    const cleanDesignation =
      jobRole.trim()


    // ==========================================================
    // NAME VALIDATION
    // ==========================================================

    if (!cleanName) {

      setError(
        'Please enter your name.'
      )

      return
    }


    // ==========================================================
    // PHONE VALIDATION
    // ==========================================================

    if (!cleanPhone) {

      setError(
        'Please enter your mobile number.'
      )

      return
    }


    if (
      !/^[6-9]\d{9}$/.test(
        cleanPhone
      )
    ) {

      setError(
        'Please enter a valid 10-digit mobile number.'
      )

      return
    }


    // ==========================================================
    // LOCATION VALIDATION
    // ==========================================================

    if (!cleanLocation) {

      setError(
        'Please enter your current location.'
      )

      return
    }


    // ==========================================================
    // UPDATE PROFILE
    // ==========================================================

    const updatedProfile = {

      ...existingProfile,

      name:
        cleanName,

      phoneNo:
        cleanPhone,

      currentLocation:
        cleanLocation,

      // Optional fields
      jobRole:
        cleanDesignation,

      gender:
        gender || '',

    }


    // ==========================================================
    // SAVE LOCAL STORAGE
    // ==========================================================

    const saved =
      saveProfileData(
        updatedProfile
      )


    if (!saved) {

      setError(
        'Unable to save your details. Please try again.'
      )

      return
    }


    // ==========================================================
    // SEND UPDATED PROFILE TO PARENT
    // ==========================================================
    //
    // Dashboard will handle Google Sheet synchronization.
    //
    // This component itself does NOT contain Google Sheet logic.
    //
    // ==========================================================

    onComplete?.(
      updatedProfile
    )
  }


  return (

    <div
      className="
        fixed inset-0 z-[1000]
        bg-black/60
        flex items-center justify-center
        p-4
      "
    >

      <div
        className="
          w-full max-w-[420px]
          max-h-[92vh]
          overflow-y-auto
          bg-white
          rounded-3xl
          shadow-2xl
          overflow-hidden
        "
      >

        {/* ================================================== */}
        {/* HEADER */}
        {/* ================================================== */}

        <div className="bg-yellow-400 px-5 py-5">

          <h2 className="text-[20px] font-extrabold text-black">
            Welcome to Work Station
          </h2>

          <p className="mt-1 text-[11px] leading-4 text-black/70">
            Please enter your basic details to continue.
          </p>

        </div>


        {/* ================================================== */}
        {/* FORM */}
        {/* ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="px-5 py-5"
        >

          {/* ================================================== */}
          {/* NAME */}
          {/* ================================================== */}

          <div className="mb-4">

            <label className="block mb-1.5 text-[12px] font-bold text-gray-800">

              Name

              <span className="text-red-500">
                *
              </span>

            </label>


            <input
              type="text"
              value={name}
              onChange={(e) => {

                setName(
                  e.target.value
                )

                setError('')
              }}
              placeholder="Enter your name"
              autoComplete="name"
              className="
                w-full h-11
                rounded-xl
                border border-gray-200
                bg-gray-50
                px-4
                text-[13px]
                text-gray-800
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* ================================================== */}
          {/* MOBILE NUMBER */}
          {/* ================================================== */}

          <div className="mb-4">

            <label className="block mb-1.5 text-[12px] font-bold text-gray-800">

              Mobile Number

              <span className="text-red-500">
                *
              </span>

            </label>


            <div className="flex">

              <div
                className="
                  h-11 px-3
                  flex items-center
                  bg-gray-100
                  border border-r-0 border-gray-200
                  rounded-l-xl
                  text-[13px]
                  font-semibold
                  text-gray-700
                "
              >
                +91
              </div>


              <input
                type="tel"
                inputMode="numeric"
                value={phoneNo}
                onChange={handlePhoneChange}
                placeholder="10 digit mobile number"
                autoComplete="tel"
                className="
                  flex-1 h-11
                  rounded-r-xl
                  border border-gray-200
                  bg-gray-50
                  px-3
                  text-[13px]
                  text-gray-800
                  outline-none
                  focus:border-yellow-400
                  focus:bg-white
                "
              />

            </div>

          </div>


          {/* ================================================== */}
          {/* CURRENT LOCATION */}
          {/* ================================================== */}

          <div className="mb-4">

            <label className="block mb-1.5 text-[12px] font-bold text-gray-800">

              Current Location

              <span className="text-red-500">
                *
              </span>

            </label>


            <input
              type="text"
              value={currentLocation}
              onChange={(e) => {

                setCurrentLocation(
                  e.target.value
                )

                setError('')
              }}
              placeholder="Enter your current location"
              autoComplete="address-level2"
              className="
                w-full h-11
                rounded-xl
                border border-gray-200
                bg-gray-50
                px-4
                text-[13px]
                text-gray-800
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* ================================================== */}
          {/* DESIGNATION */}
          {/* ================================================== */}

          <div className="mb-4">

            <label className="block mb-1.5 text-[12px] font-bold text-gray-800">

              Designation

              <span className="ml-1 text-[10px] font-normal text-gray-400">
                (Optional)
              </span>

            </label>


            <input
              type="text"
              value={jobRole}
              onChange={(e) => {

                setJobRole(
                  e.target.value
                )

                setError('')
              }}
              placeholder="e.g. Sales Executive"
              className="
                w-full h-11
                rounded-xl
                border border-gray-200
                bg-gray-50
                px-4
                text-[13px]
                text-gray-800
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* ================================================== */}
          {/* GENDER */}
          {/* ================================================== */}

          <div className="mb-5">

            <label className="block mb-1.5 text-[12px] font-bold text-gray-800">

              Gender

              <span className="ml-1 text-[10px] font-normal text-gray-400">
                (Optional)
              </span>

            </label>


            <div className="grid grid-cols-3 gap-2">

              {[
                'Male',
                'Female',
                'Other',
              ].map((option) => (

                <button
                  key={option}
                  type="button"
                  onClick={() => {

                    setGender(
                      option
                    )

                    setError('')
                  }}
                  className={`
                    h-10
                    rounded-xl
                    border
                    text-[11px]
                    font-bold
                    transition

                    ${
                      gender === option
                        ? 'border-yellow-400 bg-yellow-400 text-black'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    }
                  `}
                >
                  {option}
                </button>

              ))}

            </div>

          </div>


          {/* ================================================== */}
          {/* ERROR */}
          {/* ================================================== */}

          {error && (

            <div
              className="
                mb-4
                rounded-xl
                border border-red-100
                bg-red-50
                px-3
                py-2.5
                text-[11px]
                font-semibold
                text-red-600
              "
            >
              {error}
            </div>

          )}


          {/* ================================================== */}
          {/* SUBMIT */}
          {/* ================================================== */}

          <button
            type="submit"
            className="
              w-full
              h-12
              rounded-xl
              bg-black
              text-white
              text-[13px]
              font-extrabold
              active:scale-[0.98]
              transition
            "
          >
            Continue
          </button>


          <p className="mt-3 text-center text-[9px] text-gray-400">
            * Required fields
          </p>

        </form>

      </div>

    </div>

  )
}


export default Mobile_Login_check