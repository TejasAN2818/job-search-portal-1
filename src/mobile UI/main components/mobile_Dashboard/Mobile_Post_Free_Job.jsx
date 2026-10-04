import React, { useState } from 'react'

import Mobile_Header
  from './Mobile_Header'

import {
  sendJobPostToGoogleSheet,
} from '../../../inputs/overall/Post_Job_Google_Sheet_Action'


function Mobile_Post_Free_Job({
  onBack,
  onMenuClick,
}) {

  const [formData, setFormData] = useState({
    companyName: '',
    designation: '',
    salary: '',
    location: '',
    vacancy: '',
    contactPersonName: '',
    contactPersonNumber: '',
  })

  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)


  // ============================================================
  // INPUT CHANGE
  // ============================================================

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setError('')
  }


  // ============================================================
  // PHONE NUMBER
  // ============================================================

  const handlePhoneChange = (e) => {

    const value =
      e.target.value
        .replace(/\D/g, '')
        .slice(0, 10)

    setFormData((previous) => ({
      ...previous,
      contactPersonNumber: value,
    }))

    setError('')
  }



 // ============================================================
// SUBMIT
// ============================================================

const handleSubmit = async (e) => {

  e.preventDefault()


  // ----------------------------------------------------------
  // GET FORM VALUES
  // ----------------------------------------------------------

  const companyName =
    formData.companyName.trim()

  const designation =
    formData.designation.trim()

  const salary =
    formData.salary.trim()

  const location =
    formData.location.trim()

  const vacancy =
    String(formData.vacancy).trim()

  const contactPersonName =
    formData.contactPersonName.trim()

  const contactPersonNumber =
    formData.contactPersonNumber.trim()


  // ----------------------------------------------------------
  // VALIDATION
  // ----------------------------------------------------------

  if (!companyName) {
    setError('Please enter company name.')
    return
  }


  if (!designation) {
    setError('Please enter designation.')
    return
  }


  if (!salary) {
    setError('Please enter salary.')
    return
  }


  if (!location) {
    setError('Please enter job location.')
    return
  }


  if (!vacancy) {
    setError('Please enter number of vacancies.')
    return
  }


  if (Number(vacancy) < 1) {
    setError('Vacancy should be at least 1.')
    return
  }


  if (!contactPersonName) {
    setError('Please enter contact person name.')
    return
  }


  if (!contactPersonNumber) {
    setError('Please enter contact person number.')
    return
  }


  if (!/^[6-9]\d{9}$/.test(contactPersonNumber)) {

    setError(
      'Please enter a valid 10-digit contact number.'
    )

    return
  }


  // ----------------------------------------------------------
  // PREPARE JOB DATA
  // ----------------------------------------------------------

  const jobData = {

    companyName,

    designation,

    salary,

    location,

    vacancy: Number(vacancy),

    contactPersonName,

    contactPersonNumber,

  }


  // ----------------------------------------------------------
  // START SUBMITTING STATE
  // ----------------------------------------------------------

  setIsSubmitting(true)

  setError('')


  // ----------------------------------------------------------
  // SEND TO GOOGLE SHEET IN BACKGROUND
  // ----------------------------------------------------------

  sendJobPostToGoogleSheet(
    jobData
  )
    .then((result) => {

      if (!result?.success) {

        console.error(
          'Background Google Sheet job post failed:',
          result?.error
        )

      } else {

        console.log(
          'Job post successfully saved to Google Sheet.'
        )

      }

    })
    .catch((error) => {

      console.error(
        'Background Google Sheet job post error:',
        error
      )

    })


  // ----------------------------------------------------------
  // REALISTIC SUBMIT DELAY
  // ----------------------------------------------------------

  setTimeout(() => {

    // --------------------------------------------------------
    // SHOW SUCCESS PAGE
    // --------------------------------------------------------

    setShowSuccess(true)


    // --------------------------------------------------------
    // CLEAR FORM
    // --------------------------------------------------------

    setFormData({

      companyName: '',
      designation: '',
      salary: '',
      location: '',
      vacancy: '',
      contactPersonName: '',
      contactPersonNumber: '',

    })


    // --------------------------------------------------------
    // STOP SUBMITTING
    // --------------------------------------------------------

    setIsSubmitting(false)

  }, 1800)

}


  // ============================================================
  // SUCCESS PAGE
  // ============================================================

  if (showSuccess) {

    return (

      <div className="
        fixed
        inset-0
        bg-[#fffde8]
        overflow-hidden
      ">

        <Mobile_Header
          onMenuClick={onMenuClick}
        />


        <main className="
          absolute
          top-[58px]
          left-0
          right-0
          bottom-0
          overflow-y-auto
          px-4
          py-6
        ">

          <div className="
            min-h-[70vh]
            flex
            items-center
            justify-center
          ">

            <div className="
              w-full
              max-w-md
              bg-white
              rounded-3xl
              border
              border-green-200
              shadow-lg
              px-6
              py-8
              text-center
            ">

              <div className="
                mx-auto
                w-16
                h-16
                rounded-full
                bg-green-100
                flex
                items-center
                justify-center
                text-green-600
                text-3xl
                font-bold
              ">
                ✓
              </div>


              <h2 className="
                mt-5
                text-[20px]
                font-extrabold
                text-gray-900
              ">
                Job Posted Successfully
              </h2>


              <p className="
                mt-2
                text-[12px]
                leading-5
                text-gray-500
              ">
                Thank you for your interest in posting a job
                with Work Station. Our team will contact you
                regarding your job posting.
              </p>


              <button
                type="button"
                onClick={onBack}
                className="
                  mt-7
                  w-full
                  h-11
                  rounded-xl
                  bg-black
                  text-white
                  text-[13px]
                  font-bold
                  active:scale-[0.98]
                "
              >
                Back to Jobs
              </button>

            </div>

          </div>

        </main>

      </div>

    )
  }


  // ============================================================
  // MAIN PAGE
  // ============================================================

  return (

    <div className="
      fixed
      inset-0
      bg-[#fffde8]
      overflow-hidden
    ">

      <Mobile_Header
        onMenuClick={onMenuClick}
      />


      <main className="
        absolute
        top-[58px]
        left-0
        right-0
        bottom-0
        overflow-y-auto
        px-4
        py-4
      ">


        {/* ================================================== */}
        {/* PAGE HEADER */}
        {/* ================================================== */}

        <div className="
          flex
          items-center
          gap-3
          mb-5
        ">

          <button
            type="button"
            onClick={onBack}
            className="
              w-9
              h-9
              rounded-full
              bg-black
              text-white
              flex
              items-center
              justify-center
              text-lg
              font-bold
            "
          >
            ←
          </button>


          <div>

            <h1 className="
              text-[20px]
              font-extrabold
              text-black
            ">
              Post a Job
            </h1>

            <p className="
              mt-1
              text-[10px]
              text-gray-500
            ">
              Post your job vacancy for free
            </p>

          </div>

        </div>


        {/* ================================================== */}
        {/* FORM CARD */}
        {/* ================================================== */}

        <div className="
          w-full
          max-w-xl
          mx-auto
          bg-white
          rounded-3xl
          border
          border-yellow-200
          shadow-sm
          p-4
          mb-8
        ">


          {/* Company Name */}

          <div className="mb-4">

            <label className="
              block
              mb-1.5
              text-[11px]
              font-bold
              text-gray-800
            ">
              Company Name
            </label>

            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
              className="
                w-full
                h-11
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-3
                text-[12px]
                text-gray-900
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* Designation */}

          <div className="mb-4">

            <label className="
              block
              mb-1.5
              text-[11px]
              font-bold
              text-gray-800
            ">
              Designation
            </label>

            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Example: Sales Executive"
              className="
                w-full
                h-11
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-3
                text-[12px]
                text-gray-900
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* Salary */}

          <div className="mb-4">

            <label className="
              block
              mb-1.5
              text-[11px]
              font-bold
              text-gray-800
            ">
              Salary
            </label>

            <input
              type="text"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="Example: ₹20,000 - ₹30,000"
              className="
                w-full
                h-11
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-3
                text-[12px]
                text-gray-900
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* Location */}

          <div className="mb-4">

            <label className="
              block
              mb-1.5
              text-[11px]
              font-bold
              text-gray-800
            ">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Example: Whitefield, Bengaluru"
              className="
                w-full
                h-11
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-3
                text-[12px]
                text-gray-900
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* Vacancy */}

          <div className="mb-4">

            <label className="
              block
              mb-1.5
              text-[11px]
              font-bold
              text-gray-800
            ">
              Number of Vacancies
            </label>

            <input
              type="number"
              name="vacancy"
              min="1"
              value={formData.vacancy}
              onChange={handleChange}
              placeholder="Example: 5"
              className="
                w-full
                h-11
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-3
                text-[12px]
                text-gray-900
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* Contact Person */}

          <div className="mb-4">

            <label className="
              block
              mb-1.5
              text-[11px]
              font-bold
              text-gray-800
            ">
              Contact Person Name
            </label>

            <input
              type="text"
              name="contactPersonName"
              value={formData.contactPersonName}
              onChange={handleChange}
              placeholder="Enter contact person name"
              className="
                w-full
                h-11
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-3
                text-[12px]
                text-gray-900
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* Contact Number */}

          <div className="mb-5">

            <label className="
              block
              mb-1.5
              text-[11px]
              font-bold
              text-gray-800
            ">
              Contact Person Number
            </label>

            <input
              type="tel"
              name="contactPersonNumber"
              value={formData.contactPersonNumber}
              onChange={handlePhoneChange}
              placeholder="Enter 10-digit mobile number"
              inputMode="numeric"
              className="
                w-full
                h-11
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-3
                text-[12px]
                text-gray-900
                outline-none
                focus:border-yellow-400
                focus:bg-white
              "
            />

          </div>


          {/* ERROR */}

          {error && (

            <div className="
              mb-4
              rounded-xl
              border
              border-red-200
              bg-red-50
              px-3
              py-2.5
              text-[11px]
              font-medium
              text-red-600
            ">
              {error}
            </div>

          )}


          {/* SUBMIT */}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="
              w-full
              h-12
              rounded-xl
              bg-yellow-400
              text-black
              text-[13px]
              font-extrabold
              shadow-sm
              active:scale-[0.98]
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >

            {isSubmitting
              ? 'Submitting...'
              : 'Submit Job Posting'
            }

          </button>


          <p className="
            mt-3
            text-center
            text-[9px]
            text-gray-400
          ">
            Your job posting details will be shared with
            our team through Google Sheet.
          </p>

        </div>

      </main>

    </div>

  )
}

export default Mobile_Post_Free_Job