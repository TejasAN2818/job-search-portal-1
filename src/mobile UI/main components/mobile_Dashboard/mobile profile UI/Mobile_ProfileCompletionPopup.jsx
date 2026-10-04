import React, { useEffect, useMemo, useState } from 'react'

import Mobile_ProfileBottomSheet from './Mobile_ProfileBottomSheet'

import {
  PROFILE_COMPLETION_FIELDS,
} from '../../../../inputs/overall/profile_complition_logic'


// ============================================================
// MOBILE PROFILE COMPLETION POPUP
// ============================================================

function Mobile_ProfileCompletionPopup({
  open,
  profileData = {},
  setProfileData,
  onClose,
}) {

  // ==========================================================
  // CURRENT QUESTION
  // ==========================================================

  const [currentItemIndex, setCurrentItemIndex] =
    useState(0)


  // ==========================================================
  // CURRENT ANSWER
  // ==========================================================

  const [answer, setAnswer] =
    useState('')


  // ==========================================================
  // LANGUAGE DATA
  // ==========================================================

  const [languageName, setLanguageName] =
    useState('')

  const [languageProficiency, setLanguageProficiency] =
    useState('')


  // ==========================================================
  // GET RANKED FIELDS
  // ==========================================================

  const rankedFields = useMemo(
    () =>
      [...PROFILE_COMPLETION_FIELDS].sort(
        (a, b) => a.rank - b.rank
      ),
    []
  )


  // ==========================================================
  // CHECK COMPLETION
  // ==========================================================

  const isCompletionItemCompleted = (
    item
  ) => {

    if (!item) {
      return false
    }

    const value =
      profileData?.[item.field]


    // ========================================================
    // LANGUAGES
    // ========================================================

    if (item.type === 'languages') {

      return (
        Array.isArray(value) &&
        value.length > 0
      )
    }


    // ========================================================
    // EXPERIENCE / EDUCATION
    // ========================================================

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
        fieldValue =>
          fieldValue !== undefined &&
          fieldValue !== null &&
          String(fieldValue).trim() !== ''
      )
    }


    // ========================================================
    // NORMAL FIELD
    // ========================================================

    return (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ''
    )
  }


  // ==========================================================
  // GET INCOMPLETE FIELDS
  // ==========================================================

  const incompleteFields = useMemo(() => {

    return rankedFields.filter(
      item =>
        !isCompletionItemCompleted(item)
    )

  }, [
    rankedFields,
    profileData,
  ])


  // ==========================================================
  // CURRENT ITEM
  // ==========================================================

  const currentItem =
    incompleteFields[currentItemIndex] || null


  // ==========================================================
  // PROGRESS
  // ==========================================================

  const progress = useMemo(() => {

    const requiredFields =
      rankedFields.filter(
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
      (completedCount /
        requiredFields.length) *
        100
    )

  }, [
    rankedFields,
    profileData,
  ])


  // ==========================================================
  // RESET WHEN POPUP OPENS
  // ==========================================================

  useEffect(() => {

    if (!open) {
      return
    }

    setCurrentItemIndex(0)

    setAnswer('')

    setLanguageName('')

    setLanguageProficiency('')

  }, [open])


  // ==========================================================
  // RESET ANSWER WHEN QUESTION CHANGES
  // ==========================================================

  useEffect(() => {

    if (!currentItem) {

      setAnswer('')

      return
    }


    const field =
      currentItem.field

    const type =
      currentItem.type


    // ========================================================
    // NORMAL FIELD
    // ========================================================

    if (
      type !== 'experience' &&
      type !== 'education' &&
      type !== 'languages'
    ) {

      setAnswer(
        profileData?.[field] || ''
      )

      return
    }


    // ========================================================
    // EXPERIENCE
    // ========================================================

    if (type === 'experience') {

      setAnswer('')

      return
    }


    // ========================================================
    // EDUCATION
    // ========================================================

    if (type === 'education') {

      setAnswer('')

      return
    }


    // ========================================================
    // LANGUAGES
    // ========================================================

    if (type === 'languages') {

      setLanguageName('')

      setLanguageProficiency(
        currentItem.proficiencyOptions?.[0] || ''
      )
    }

  }, [
    currentItem,
    profileData,
  ])


  // ==========================================================
  // UPDATE PROFILE
  // ==========================================================

  const updateProfileField = (
    field,
    value
  ) => {

    setProfileData(prev => ({
      ...prev,
      [field]: value,
    }))

  }


  // ==========================================================
  // NESTED UPDATE
  // ==========================================================

  const updateNestedField = (
    parent,
    field,
    value
  ) => {

    setProfileData(prev => ({
      ...prev,

      [parent]: {
        ...(prev[parent] || {}),
        [field]: value,
      },
    }))

  }


  // ==========================================================
  // CHECK SIMPLE ANSWER
  // ==========================================================

  const hasAnswer = () => {

    return (
      answer !== undefined &&
      answer !== null &&
      String(answer).trim() !== ''
    )

  }


  // ==========================================================
  // EXPERIENCE FIELDS
  // ==========================================================

  const experienceFields = [

    {
      field: 'designation',
      question: 'What was your designation?',
      placeholder: 'Enter designation',
      type: 'text',
    },

    {
      field: 'industry',
      question: 'Which industry did you work in?',
      placeholder: 'Enter industry',
      type: 'text',
    },

    {
      field: 'salary',
      question: 'What was your salary?',
      placeholder: 'Enter salary',
      type: 'number',
    },

    {
      field: 'years',
      question: 'How many years did you work?',
      placeholder: 'Enter years',
      type: 'number',
    },

    {
      field: 'companyName',
      question: 'What was the company name?',
      placeholder: 'Enter company name',
      type: 'text',
    },

  ]


  // ==========================================================
  // EDUCATION FIELDS
  // ==========================================================

  const getEducationFields = (
    educationType
  ) => {

    // ========================================================
    // 10TH
    // ========================================================

    if (educationType === 'tenth') {

      return [

        {
          field: 'qualification',
          question: 'What is your 10th qualification?',
          placeholder: 'Enter qualification',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question: 'What is your 10th passout year?',
          placeholder: 'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question: 'What are your 10th marks?',
          placeholder: 'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question: 'Where is your 10th school located?',
          placeholder: 'Enter school location',
          type: 'text',
        },

      ]

    }


    // ========================================================
    // PUC
    // ========================================================

    if (educationType === 'puc') {

      return [

        {
          field: 'pucName',
          question: 'What is your PUC name?',
          placeholder: 'Enter PUC name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question: 'What is your PUC passout year?',
          placeholder: 'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question: 'What are your PUC marks?',
          placeholder: 'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question: 'Where is your PUC college located?',
          placeholder: 'Enter college location',
          type: 'text',
        },

      ]

    }


    // ========================================================
    // DIPLOMA
    // ========================================================

    if (educationType === 'diploma') {

      return [

        {
          field: 'diplomaName',
          question: 'What is your diploma name?',
          placeholder: 'Enter diploma name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question: 'What is your diploma passout year?',
          placeholder: 'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question: 'What are your diploma marks?',
          placeholder: 'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question: 'Where is your diploma college located?',
          placeholder: 'Enter college location',
          type: 'text',
        },

      ]

    }


    // ========================================================
    // DEGREE
    // ========================================================

    if (educationType === 'degree') {

      return [

        {
          field: 'degreeName',
          question: 'What is your degree name?',
          placeholder: 'Enter degree name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question: 'What is your degree passout year?',
          placeholder: 'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question: 'What are your degree marks?',
          placeholder: 'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question: 'Where is your degree college located?',
          placeholder: 'Enter college location',
          type: 'text',
        },

      ]

    }


    // ========================================================
    // MASTERS
    // ========================================================

    if (educationType === 'masters') {

      return [

        {
          field: 'mastersName',
          question: 'What is your masters name?',
          placeholder: 'Enter masters name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question: 'What is your masters passout year?',
          placeholder: 'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question: 'What are your masters marks?',
          placeholder: 'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question: 'Where is your masters college located?',
          placeholder: 'Enter college location',
          type: 'text',
        },

      ]

    }


    return []

  }


  // ==========================================================
  // GET CURRENT GROUP FIELD
  // ==========================================================

  const getCurrentGroupField = () => {

    if (!currentItem) {
      return null
    }


    // ========================================================
    // EXPERIENCE
    // ========================================================

    if (
      currentItem.type === 'experience'
    ) {

      const experience =
        profileData?.[currentItem.field] || {}


      const nextField =
        experienceFields.find(
          item =>
            !experience?.[item.field] ||
            String(
              experience[item.field]
            ).trim() === ''
        )


      return nextField || null

    }


    // ========================================================
    // EDUCATION
    // ========================================================

    if (
      currentItem.type === 'education'
    ) {

      const education =
        profileData?.[currentItem.field] || {}


      const fields =
        getEducationFields(
          currentItem.educationType
        )


      const nextField =
        fields.find(
          item =>
            !education?.[item.field] ||
            String(
              education[item.field]
            ).trim() === ''
        )


      return nextField || null

    }


    return null

  }


  const currentGroupField =
    getCurrentGroupField()


  // ==========================================================
  // QUESTION TEXT
  // ==========================================================

  const getQuestion = () => {

    if (!currentItem) {
      return ''
    }


    if (
      currentItem.type === 'experience'
    ) {

      return (
        currentGroupField?.question ||
        currentItem.question
      )

    }


    if (
      currentItem.type === 'education'
    ) {

      return (
        currentGroupField?.question ||
        currentItem.question
      )

    }


    return currentItem.question

  }


  // ==========================================================
  // PLACEHOLDER
  // ==========================================================

  const getPlaceholder = () => {

    if (
      currentItem?.type === 'experience'
    ) {

      return (
        currentGroupField?.placeholder ||
        ''
      )

    }


    if (
      currentItem?.type === 'education'
    ) {

      return (
        currentGroupField?.placeholder ||
        ''
      )

    }


    return currentItem?.placeholder || ''

  }


  // ==========================================================
  // ANSWER INPUT TYPE
  // ==========================================================

  const getInputType = () => {

    if (
      currentItem?.type === 'experience'
    ) {

      return (
        currentGroupField?.type ||
        'text'
      )

    }


    if (
      currentItem?.type === 'education'
    ) {

      return (
        currentGroupField?.type ||
        'text'
      )

    }


    return currentItem?.type || 'text'

  }


  // ==========================================================
  // SAVE AND CONTINUE
  // ==========================================================

  const handleContinue = () => {

    if (!currentItem) {
      return
    }


    // ========================================================
    // LANGUAGES
    // ========================================================

    if (
      currentItem.type === 'languages'
    ) {

      if (
        !languageName.trim()
      ) {
        return
      }


      const newLanguage = {

        language:
          languageName.trim(),

        proficiency:
          languageProficiency ||
          currentItem.proficiencyOptions?.[0] ||
          'Manageable',

      }


      setProfileData(prev => ({
        ...prev,

        languages: [
          ...(Array.isArray(prev.languages)
            ? prev.languages
            : []),

          newLanguage,
        ],
      }))


      setLanguageName('')

      setLanguageProficiency(
        currentItem.proficiencyOptions?.[0] || ''
      )


      return
    }


    // ========================================================
    // EXPERIENCE
    // ========================================================

    if (
      currentItem.type === 'experience'
    ) {

      if (!currentGroupField) {

        moveToNextRank()

        return
      }


      if (!hasAnswer()) {
        return
      }


      updateNestedField(
        currentItem.field,
        currentGroupField.field,
        answer
      )


      setAnswer('')

      return
    }


    // ========================================================
    // EDUCATION
    // ========================================================

    if (
      currentItem.type === 'education'
    ) {

      if (!currentGroupField) {

        moveToNextRank()

        return
      }


      if (!hasAnswer()) {
        return
      }


      updateNestedField(
        currentItem.field,
        currentGroupField.field,
        answer
      )


      setAnswer('')

      return
    }


    // ========================================================
    // NORMAL FIELD
    // ========================================================

    if (!hasAnswer()) {
      return
    }


    updateProfileField(
      currentItem.field,
      answer
    )


    setAnswer('')

  }


  // ==========================================================
  // MOVE TO NEXT RANK
  // ==========================================================

  const moveToNextRank = () => {

    setCurrentItemIndex(
      previous => {

        const nextIndex =
          previous + 1


        if (
          nextIndex >=
          incompleteFields.length
        ) {

          return previous

        }


        return nextIndex

      }
    )

  }


  // ==========================================================
  // NEXT QUESTION
  // ==========================================================

  useEffect(() => {

    if (!currentItem) {
      return
    }


    if (
      currentItem.type === 'experience' ||
      currentItem.type === 'education'
    ) {

      const groupField =
        getCurrentGroupField()


      if (!groupField) {

        setCurrentItemIndex(
          previous =>
            previous + 1
        )

      }

    }

  }, [
    profileData,
    currentItem,
  ])


  // ==========================================================
  // CLOSE
  // ==========================================================

  if (!open) {
    return null
  }


  // ==========================================================
  // COMPLETE
  // ==========================================================

  if (!currentItem) {

    return (

      <Mobile_ProfileBottomSheet
        title="Profile Complete"
        onClose={onClose}
      >

        <div
          className="
            min-h-[45vh]
            flex
            flex-col
            items-center
            justify-center
            text-center
            px-5
          "
        >

          <div
            className="
              w-[72px]
              h-[72px]
              rounded-full
              bg-[#76d64f]
              flex
              items-center
              justify-center
              text-[32px]
            "
          >
            ✓
          </div>


          <h2
            className="
              mt-5
              text-[22px]
              font-bold
              text-black
            "
          >
            Profile Complete!
          </h2>


          <p
            className="
              mt-2
              text-[13px]
              text-gray-500
            "
          >
            Your profile is 100% complete.
          </p>


          <button
            type="button"
            onClick={onClose}
            className="
              mt-6
              h-[44px]
              px-7
              rounded-full
              bg-[#76d64f]
              text-black
              text-[14px]
              font-bold
              active:scale-95
              transition-transform
            "
          >
            Done
          </button>

        </div>

      </Mobile_ProfileBottomSheet>

    )

  }


  // ==========================================================
  // RANK DISPLAY
  // ==========================================================

  const currentRank =
    currentItem.rank


  // ==========================================================
  // CURRENT INPUT
  // ==========================================================

  const inputType =
    getInputType()


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <Mobile_ProfileBottomSheet
      title="Complete Your Profile"
      onClose={onClose}
    >

      {/* =====================================================
          PROGRESS
      ===================================================== */}

      <div className="mb-6">

        <div
          className="
            flex
            items-center
            justify-between
            mb-2
          "
        >

          <span
            className="
              text-[11px]
              font-semibold
              text-gray-500
            "
          >
            Profile completion
          </span>


          <span
            className="
              text-[12px]
              font-bold
              text-black
            "
          >
            {progress}%
          </span>

        </div>


        <div
          className="
            w-full
            h-[7px]
            rounded-full
            bg-gray-200
            overflow-hidden
          "
        >

          <div
            className="
              h-full
              rounded-full
              bg-[#76d64f]
              transition-all
              duration-300
            "
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </div>


      {/* =====================================================
          RANK
      ===================================================== */}

      <div
        className="
          inline-flex
          items-center
          px-[10px]
          py-[5px]
          rounded-full
          bg-[#fff36b]
          text-[10px]
          font-bold
          text-black
          mb-4
        "
      >
        Step {currentRank}
      </div>


      {/* =====================================================
          QUESTION
      ===================================================== */}

      <h2
        className="
          text-[20px]
          leading-[27px]
          font-bold
          text-black
          mb-5
        "
      >
        {getQuestion()}
      </h2>


      {/* =====================================================
          LANGUAGES
      ===================================================== */}

      {currentItem.type === 'languages' && (

        <div>

          <input
            type="text"
            value={languageName}
            onChange={(e) =>
              setLanguageName(
                e.target.value
              )
            }
            placeholder="Enter language"
            className="
              w-full
              h-[46px]
              rounded-[12px]
              border
              border-gray-200
              bg-white
              px-[13px]
              text-[13px]
              text-black
              outline-none
              focus:border-[#76d64f]
            "
          />


          <div className="mt-4">

            <p
              className="
                mb-2
                text-[11px]
                font-semibold
                text-gray-600
              "
            >
              Proficiency
            </p>


            <div
              className="
                grid
                grid-cols-3
                gap-2
              "
            >

              {(
                currentItem.proficiencyOptions ||
                []
              ).map(
                option => (

                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setLanguageProficiency(
                        option
                      )
                    }
                    className={`
                      h-[40px]
                      rounded-[10px]
                      border
                      text-[10px]
                      font-semibold
                      ${
                        languageProficiency === option
                          ? 'bg-[#76d64f] border-[#76d64f] text-black'
                          : 'bg-white border-gray-200 text-gray-600'
                      }
                    `}
                  >
                    {option}
                  </button>

                )
              )}

            </div>

          </div>


          {/* CURRENT LANGUAGES */}

          {profileData.languages?.length > 0 && (

            <div className="mt-5">

              <p
                className="
                  text-[10px]
                  font-semibold
                  text-gray-500
                  mb-2
                "
              >
                Added languages
              </p>


              <div className="space-y-2">

                {profileData.languages.map(
                  (item, index) => (

                    <div
                      key={`${item.language}-${index}`}
                      className="
                        flex
                        items-center
                        justify-between
                        bg-gray-100
                        rounded-[10px]
                        px-3
                        py-2
                      "
                    >

                      <span
                        className="
                          text-[12px]
                          font-semibold
                          text-black
                        "
                      >
                        {item.language}
                      </span>


                      <span
                        className="
                          text-[10px]
                          text-gray-500
                        "
                      >
                        {item.proficiency}
                      </span>

                    </div>

                  )
                )}

              </div>

            </div>

          )}

        </div>

      )}


      {/* =====================================================
          SELECT
      ===================================================== */}

      {currentItem.type === 'select' && (

        <div className="space-y-2">

          {(
            currentItem.options ||
            []
          ).map(
            option => (

              <button
                key={option}
                type="button"
                onClick={() =>
                  setAnswer(option)
                }
                className={`
                  w-full
                  min-h-[46px]
                  rounded-[12px]
                  border
                  px-4
                  text-left
                  text-[13px]
                  font-semibold
                  transition-all
                  ${
                    answer === option
                      ? 'border-[#76d64f] bg-[#76d64f] text-black'
                      : 'border-gray-200 bg-white text-gray-700'
                  }
                `}
              >
                {option}
              </button>

            )
          )}

        </div>

      )}


      {/* =====================================================
          DATE / TEXT / NUMBER / EMAIL / TEL
      ===================================================== */}

      {(
        currentItem.type === 'text' ||
        currentItem.type === 'tel' ||
        currentItem.type === 'email' ||
        currentItem.type === 'date' ||
        currentItem.type === 'number' ||
        currentItem.type === 'experience' ||
        currentItem.type === 'education'
      ) && (

        <input
          type={inputType}
          value={answer}
          onChange={(e) =>
            setAnswer(
              e.target.value
            )
          }
          placeholder={
            getPlaceholder()
          }
          className="
            w-full
            h-[48px]
            rounded-[12px]
            border
            border-gray-200
            bg-white
            px-[14px]
            text-[13px]
            text-black
            outline-none
            focus:border-[#76d64f]
            focus:ring-1
            focus:ring-[#76d64f]
          "
        />

      )}


      {/* =====================================================
          CONTINUE
      ===================================================== */}

      <button
        type="button"
        onClick={handleContinue}
        className="
          mt-7
          w-full
          h-[46px]
          rounded-[13px]
          bg-[#76d64f]
          text-black
          text-[14px]
          font-bold
          active:scale-[0.98]
          transition-transform
        "
      >
        Save & Continue
      </button>


      {/* =====================================================
          SMALL INFO
      ===================================================== */}

      <p
        className="
          mt-3
          text-center
          text-[10px]
          leading-[14px]
          text-gray-400
        "
      >
        Your answer will be saved automatically.
      </p>

    </Mobile_ProfileBottomSheet>

  )

}

export default Mobile_ProfileCompletionPopup