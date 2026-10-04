import React from 'react'

import {
  getProfileData,
} from '../../../../inputs/overall/Profile_Storage'

import {
  PROFILE_COMPLETION_FIELDS,
} from '../../../../inputs/overall/profile_complition_logic'


function Mobile_Sidebar_Profile({
  onClose,
  onProfileClick,
}) {

  // ============================================================
  // GET PROFILE DATA FROM LOCAL STORAGE
  // ============================================================

  const profileData = getProfileData()


  // ============================================================
  // PROFILE DETAILS
  // ============================================================

  const name =
    String(
      profileData?.name || ''
    ).trim()


  const phoneNo =
    String(
      profileData?.phoneNo || ''
    ).trim()


  const currentLocation =
    String(
      profileData?.currentLocation || ''
    ).trim()


  // ============================================================
  // CHECK COMPLETION ITEM
  // ============================================================

  const isCompletionItemCompleted = (
    item
  ) => {

    if (!item) {
      return false
    }


    const value =
      profileData?.[item.field]


    // ==========================================================
    // LANGUAGES
    // ==========================================================

    if (
      item.type === 'languages'
    ) {

      return (
        Array.isArray(value) &&
        value.length > 0
      )

    }


    // ==========================================================
    // EXPERIENCE / EDUCATION
    // ==========================================================

    if (
      item.type === 'experience' ||
      item.type === 'education'
    ) {

      if (
        !value ||
        typeof value !== 'object'
      ) {

        return false

      }


      return Object.values(value).some(
        fieldValue => {

          return (
            fieldValue !== undefined &&
            fieldValue !== null &&
            String(fieldValue).trim() !== ''
          )

        }
      )

    }


    // ==========================================================
    // NORMAL FIELD
    // ==========================================================

    return (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ''
    )

  }


  // ============================================================
  // CALCULATE PROFILE COMPLETION
  // ============================================================

  const calculateProfileCompletion = () => {

    const requiredFields =
      PROFILE_COMPLETION_FIELDS.filter(
        item => item.required
      )


    if (!requiredFields.length) {
      return 100
    }


    const completedCount =
      requiredFields.filter(
        item =>
          isCompletionItemCompleted(item)
      ).length


    return Math.round(
      (
        completedCount /
        requiredFields.length
      ) * 100
    )

  }


  // ============================================================
  // FINAL COMPLETION %
  // ============================================================

  const profileCompletion =
    calculateProfileCompletion()


  // ============================================================
  // OPEN PROFILE PAGE
  // ============================================================

  const handleProfileClick = () => {

    if (onClose) {
      onClose()
    }

    if (onProfileClick) {
      onProfileClick()
    }

  }


  return (

    <button
      type="button"
      onClick={handleProfileClick}
      className="
        w-full
        h-[75px]
        bg-yellow-400
        px-3
        flex
        items-center
        text-left
        active:scale-[0.99]
        transition-transform
      "
    >

      {/* ========================================================
          PROFILE CIRCLE
      ======================================================== */}

      <div className="relative shrink-0">

        <div
          className="
            w-[62px]
            h-[62px]
            rounded-full
            border-[2px]
            border-black
            bg-white
            flex
            items-center
            justify-center
            overflow-hidden
          "
        >

          {/* Profile Icon */}

          <div
            className="
              relative
              w-[38px]
              h-[42px]
            "
          >

            {/* Head */}

            <div
              className="
                absolute
                top-0
                left-1/2
                -translate-x-1/2
                w-[19px]
                h-[19px]
                rounded-full
                border-[2px]
                border-black
                bg-white
              "
            />


            {/* Body */}

            <div
              className="
                absolute
                bottom-0
                left-1/2
                -translate-x-1/2
                w-[38px]
                h-[22px]
                rounded-t-[22px]
                border-[2px]
                border-black
                bg-white
              "
            />

          </div>

        </div>


        {/* ======================================================
            PROFILE COMPLETION %
        ====================================================== */}

        <div
          className="
            absolute
            bottom-[-3px]
            left-1/2
            -translate-x-1/2
            bg-white
            rounded-full
            px-2
            text-[12px]
            font-bold
            border
            border-black
          "
        >
          {profileCompletion}%
        </div>

      </div>


      {/* ========================================================
          USER DETAILS
      ======================================================== */}

      <div className="ml-3 min-w-0 flex-1">

        <h2
          className="
            text-[13px]
            font-bold
            text-black
            truncate
          "
        >
          {name || 'User'}
        </h2>


        <p
          className="
            text-[9px]
            text-black
            truncate
          "
        >
          {phoneNo || 'Mobile number not added'}
        </p>


        <p
          className="
            text-[9px]
            text-black
            truncate
          "
        >
          {currentLocation || 'Location not added'}
        </p>


        {/* ======================================================
            COMPLETE PROFILE
        ====================================================== */}

        <span
          className="
            inline-block
            text-[11px]
            font-semibold
            text-blue-600
          "
        >
          Complete profile →
        </span>

      </div>


    </button>

  )

}


export default Mobile_Sidebar_Profile