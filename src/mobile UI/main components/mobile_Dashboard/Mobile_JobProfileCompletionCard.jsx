import React, {
  useEffect,
  useMemo,
  useState,
} from 'react'

import {
  getProfileData,
  saveProfileData,
} from '../../../inputs/overall/Profile_Storage'

import {
  PROFILE_COMPLETION_FIELDS,
} from '../../../inputs/overall/profile_complition_logic'


function Mobile_JobProfileCompletionCard({
  question,
  onGoToProfile,
}) {


  // ============================================================
  // PROFILE DATA
  // ============================================================

  const [profileData, setProfileData] =
    useState(() => getProfileData())


  // ============================================================
  // CURRENT QUESTION
  // ============================================================

  const [currentQuestion, setCurrentQuestion] =
    useState(question || null)


  // ============================================================
  // ANSWER
  // ============================================================

  const [answer, setAnswer] =
    useState('')


  // ============================================================
  // LANGUAGE
  // ============================================================

  const [languageName, setLanguageName] =
    useState('')


  const [languageProficiency, setLanguageProficiency] =
    useState('')


  // ============================================================
  // RANKED FIELDS
  // ============================================================

  const rankedFields = useMemo(() => {

    return [
      ...PROFILE_COMPLETION_FIELDS,
    ].sort(
      (a, b) =>
        a.rank - b.rank
    )

  }, [])


  // ============================================================
  // CHECK COMPLETION
  // ============================================================

  const isCompletionItemCompleted = (
    item,
    data = profileData
  ) => {

    if (!item) {
      return false
    }


    const value =
      data?.[item.field]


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
  // ALL INCOMPLETE QUESTIONS
  // ============================================================

  const incompleteQuestions = useMemo(() => {

    return rankedFields.filter(
      item =>
        !isCompletionItemCompleted(item)
    )

  }, [
    rankedFields,
    profileData,
  ])


  // ============================================================
  // EXPERIENCE FIELDS
  // ============================================================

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


  // ============================================================
  // EDUCATION FIELDS
  // ============================================================

  const getEducationFields = (
    educationType
  ) => {

    if (
      educationType === 'tenth'
    ) {

      return [

        {
          field: 'qualification',
          question:
            'What is your 10th qualification?',
          placeholder:
            'Enter qualification',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question:
            'What is your 10th passout year?',
          placeholder:
            'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question:
            'What are your 10th marks?',
          placeholder:
            'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question:
            'Where is your 10th school located?',
          placeholder:
            'Enter school location',
          type: 'text',
        },

      ]

    }


    if (
      educationType === 'puc'
    ) {

      return [

        {
          field: 'pucName',
          question:
            'What is your PUC name?',
          placeholder:
            'Enter PUC name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question:
            'What is your PUC passout year?',
          placeholder:
            'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question:
            'What are your PUC marks?',
          placeholder:
            'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question:
            'Where is your PUC college located?',
          placeholder:
            'Enter college location',
          type: 'text',
        },

      ]

    }


    if (
      educationType === 'diploma'
    ) {

      return [

        {
          field: 'diplomaName',
          question:
            'What is your diploma name?',
          placeholder:
            'Enter diploma name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question:
            'What is your diploma passout year?',
          placeholder:
            'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question:
            'What are your diploma marks?',
          placeholder:
            'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question:
            'Where is your diploma college located?',
          placeholder:
            'Enter college location',
          type: 'text',
        },

      ]

    }


    if (
      educationType === 'degree'
    ) {

      return [

        {
          field: 'degreeName',
          question:
            'What is your degree name?',
          placeholder:
            'Enter degree name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question:
            'What is your degree passout year?',
          placeholder:
            'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question:
            'What are your degree marks?',
          placeholder:
            'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question:
            'Where is your degree college located?',
          placeholder:
            'Enter college location',
          type: 'text',
        },

      ]

    }


    if (
      educationType === 'masters'
    ) {

      return [

        {
          field: 'mastersName',
          question:
            'What is your masters name?',
          placeholder:
            'Enter masters name',
          type: 'text',
        },

        {
          field: 'passoutYear',
          question:
            'What is your masters passout year?',
          placeholder:
            'Enter passout year',
          type: 'number',
        },

        {
          field: 'marks',
          question:
            'What are your masters marks?',
          placeholder:
            'Enter marks / percentage',
          type: 'text',
        },

        {
          field: 'collegeLocation',
          question:
            'Where is your masters college located?',
          placeholder:
            'Enter college location',
          type: 'text',
        },

      ]

    }


    return []

  }


  // ============================================================
  // CURRENT GROUP FIELD
  // ============================================================

  const currentGroupField = useMemo(() => {

    if (!currentQuestion) {
      return null
    }


    // ==========================================================
    // EXPERIENCE
    // ==========================================================

    if (
      currentQuestion.type ===
      'experience'
    ) {

      const experience =
        profileData?.[
          currentQuestion.field
        ] || {}


      return (
        experienceFields.find(
          item =>
            !experience?.[
              item.field
            ] ||
            String(
              experience[
                item.field
              ]
            ).trim() === ''
        ) || null
      )

    }


    // ==========================================================
    // EDUCATION
    // ==========================================================

    if (
      currentQuestion.type ===
      'education'
    ) {

      const education =
        profileData?.[
          currentQuestion.field
        ] || {}


      const fields =
        getEducationFields(
          currentQuestion.educationType
        )


      return (
        fields.find(
          item =>
            !education?.[
              item.field
            ] ||
            String(
              education[
                item.field
              ]
            ).trim() === ''
        ) || null
      )

    }


    return null

  }, [
    currentQuestion,
    profileData,
  ])


  // ============================================================
  // QUESTION TEXT
  // ============================================================

  const questionText = useMemo(() => {

    if (!currentQuestion) {
      return ''
    }


    if (
      currentQuestion.type ===
        'experience' ||
      currentQuestion.type ===
        'education'
    ) {

      return (
        currentGroupField?.question ||
        currentQuestion.question
      )

    }


    return currentQuestion.question

  }, [
    currentQuestion,
    currentGroupField,
  ])


  // ============================================================
  // INPUT TYPE
  // ============================================================

  const inputType = useMemo(() => {

    if (!currentQuestion) {
      return 'text'
    }


    if (
      currentQuestion.type ===
        'experience' ||
      currentQuestion.type ===
        'education'
    ) {

      return (
        currentGroupField?.type ||
        'text'
      )

    }


    return currentQuestion.type

  }, [
    currentQuestion,
    currentGroupField,
  ])


  // ============================================================
  // PLACEHOLDER
  // ============================================================

  const placeholder = useMemo(() => {

    if (!currentQuestion) {
      return ''
    }


    if (
      currentQuestion.type ===
        'experience' ||
      currentQuestion.type ===
        'education'
    ) {

      return (
        currentGroupField?.placeholder ||
        ''
      )

    }


    return (
      currentQuestion.placeholder ||
      ''
    )

  }, [
    currentQuestion,
    currentGroupField,
  ])


  // ============================================================
  // RESET / LOAD ANSWER WHEN QUESTION CHANGES
  // ============================================================

  useEffect(() => {

    setAnswer('')

    setLanguageName('')

    if (
      currentQuestion?.type ===
      'languages'
    ) {

      setLanguageProficiency(
        currentQuestion
          .proficiencyOptions?.[0] ||
        'Manageable'
      )

    } else {

      setLanguageProficiency('')

    }

  }, [
    currentQuestion,
  ])


  // ============================================================
  // PROFILE COMPLETION %
  // ============================================================

  const profileCompletion = useMemo(() => {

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
          isCompletionItemCompleted(
            item
          )
      ).length


    return Math.round(
      (
        completedCount /
        requiredFields.length
      ) * 100
    )

  }, [
    rankedFields,
    profileData,
  ])


  // ============================================================
  // MOVE TO NEXT QUESTION
  // ============================================================

  const moveToNextQuestion = (
    updatedProfile
  ) => {

    const nextIncomplete =
      rankedFields.filter(
        item =>
          !isCompletionItemCompleted(
            item,
            updatedProfile
          )
      )


    if (!nextIncomplete.length) {

      setCurrentQuestion(null)

      return

    }


    // ==========================================================
    // FIND QUESTION AFTER CURRENT QUESTION
    // ==========================================================

    const currentRank =
      currentQuestion?.rank || 0


    const nextQuestion =
      nextIncomplete.find(
        item =>
          item.rank > currentRank
      )


    // ==========================================================
    // IF THERE IS A NEXT RANK
    // ==========================================================

    if (nextQuestion) {

      setCurrentQuestion(
        nextQuestion
      )

      return

    }


    // ==========================================================
    // FALLBACK
    // ==========================================================

    setCurrentQuestion(
      nextIncomplete[0]
    )

  }


  // ============================================================
  // CONTINUE
  // ============================================================

  const handleContinue = () => {

    if (!currentQuestion) {
      return
    }


    // ==========================================================
    // LANGUAGE
    // ==========================================================

    if (
      currentQuestion.type ===
      'languages'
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
          currentQuestion
            .proficiencyOptions?.[0] ||
          'Manageable',

      }


      const updatedProfile = {

        ...profileData,

        languages: [

          ...(
            Array.isArray(
              profileData.languages
            )
              ? profileData.languages
              : []
          ),

          newLanguage,

        ],

      }


      saveProfileData(
        updatedProfile
      )

      setProfileData(
        updatedProfile
      )


      // MOVE QUESTION
      moveToNextQuestion(
        updatedProfile
      )


      return

    }


    // ==========================================================
    // EXPERIENCE / EDUCATION
    // ==========================================================

    if (
      currentQuestion.type ===
        'experience' ||
      currentQuestion.type ===
        'education'
    ) {

      if (!currentGroupField) {
        return
      }


      if (
        !answer.trim()
      ) {
        return
      }


      const updatedProfile = {

        ...profileData,

        [currentQuestion.field]: {

          ...(
            profileData[
              currentQuestion.field
            ] || {}
          ),

          [currentGroupField.field]:
            answer.trim(),

        },

      }


      saveProfileData(
        updatedProfile
      )

      setProfileData(
        updatedProfile
      )


      // MOVE QUESTION
      moveToNextQuestion(
        updatedProfile
      )


      return

    }


    // ==========================================================
    // NORMAL FIELD
    // ==========================================================

    if (
      !answer.trim()
    ) {
      return
    }


    const updatedProfile = {

      ...profileData,

      [currentQuestion.field]:
        answer.trim(),

    }


    saveProfileData(
      updatedProfile
    )

    setProfileData(
      updatedProfile
    )


    // MOVE QUESTION
    moveToNextQuestion(
      updatedProfile
    )

  }


  // ============================================================
  // PROFILE COMPLETE
  // ============================================================

  if (!currentQuestion) {

    return (

      <div
        className="
          w-full
          min-h-[171px]
          rounded-[18px]
          bg-[#76d64f]
          p-2
        "
      >

        <div
          className="
            h-full
            min-h-[155px]
            rounded-[15px]
            bg-white
            px-3
            py-3
            flex
            flex-col
            justify-center
            items-center
            text-center
          "
        >

          <div
            className="
              w-[42px]
              h-[42px]
              rounded-full
              bg-[#76d64f]
              flex
              items-center
              justify-center
              text-[20px]
              font-bold
            "
          >
            ✓
          </div>


          <p
            className="
              mt-2
              text-[14px]
              font-extrabold
              text-black
            "
          >
            Profile Complete
          </p>


          <p
            className="
              mt-1
              text-[9px]
              text-gray-500
            "
          >
            Your profile is 100% complete.
          </p>

        </div>

      </div>

    )

  }


  // ============================================================
  // RETURN
  // ============================================================

  return (

    <div
      className="
        w-full
        min-h-[171px]
        rounded-[18px]
        bg-[#76d64f]
        p-2
      "
    >

      <div
        className="
          min-h-[155px]
          rounded-[15px]
          bg-white
          px-3
          py-3
        "
      >

        {/* ====================================================
            TOP
        ==================================================== */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >

          <div className="min-w-0">

            <p
              className="
                text-[9px]
                font-semibold
                text-gray-400
                uppercase
                tracking-wide
              "
            >
              Complete your profile
            </p>


            <h3
              className="
                mt-[1px]
                text-[13px]
                font-extrabold
                text-black
              "
            >
              Profile question
            </h3>

          </div>


          {/* COMPLETION */}

          <div
            className="
              shrink-0
              w-[38px]
              h-[38px]
              rounded-full
              bg-[#76d64f]
              flex
              items-center
              justify-center
              text-[9px]
              font-extrabold
              text-black
            "
          >
            {profileCompletion}%
          </div>

        </div>


        {/* ====================================================
            QUESTION
        ==================================================== */}

        <div
          className="
            mt-2
            flex
            items-center
            gap-2
          "
        >

          <div
            className="
              shrink-0
              w-[25px]
              h-[25px]
              rounded-full
              bg-black
              text-white
              flex
              items-center
              justify-center
              text-[9px]
              font-extrabold
            "
          >
            {currentQuestion.rank}
          </div>


          <p
            className="
              text-[11px]
              leading-[14px]
              font-bold
              text-black
              line-clamp-2
            "
          >
            {questionText}
          </p>

        </div>


        {/* ====================================================
            TEXT / NUMBER / DATE / EMAIL / TEL
        ==================================================== */}

        {(
          currentQuestion.type ===
            'text' ||
          currentQuestion.type ===
            'number' ||
          currentQuestion.type ===
            'date' ||
          currentQuestion.type ===
            'email' ||
          currentQuestion.type ===
            'tel' ||
          currentQuestion.type ===
            'experience' ||
          currentQuestion.type ===
            'education'
        ) && (

          <input
            type={inputType}
            value={answer}
            onChange={(e) =>
              setAnswer(
                e.target.value
              )
            }
            placeholder={placeholder}
            className="
              mt-2
              w-full
              h-[32px]
              rounded-[9px]
              border
              border-gray-200
              bg-gray-50
              px-2
              text-[10px]
              text-black
              outline-none
              focus:border-[#76d64f]
              focus:ring-1
              focus:ring-[#76d64f]
            "
          />

        )}


        {/* ====================================================
            SELECT
        ==================================================== */}

        {currentQuestion.type ===
          'select' && (

          <div
            className="
              mt-2
              flex
              gap-1
              overflow-x-auto
              scrollbar-hide
            "
          >

            {(
              currentQuestion.options ||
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
                    shrink-0
                    h-[30px]
                    px-3
                    rounded-full
                    border
                    text-[9px]
                    font-semibold
                    ${
                      answer === option
                        ? 'bg-[#76d64f] border-[#76d64f] text-black'
                        : 'bg-gray-50 border-gray-200 text-gray-700'
                    }
                  `}
                >
                  {option}
                </button>

              )
            )}

          </div>

        )}


        {/*====================================================
            LANGUAGE
        ====================================================*/}

        {currentQuestion.type ===
          'languages' && (

          <div
            className="
              mt-2
              flex
              gap-1
            "
          >

            <input
              type="text"
              value={languageName}
              onChange={(e) =>
                setLanguageName(
                  e.target.value
                )
              }
              placeholder="Language"
              className="
                flex-1
                min-w-0
                h-[30px]
                rounded-[9px]
                border
                border-gray-200
                bg-gray-50
                px-2
                text-[10px]
                outline-none
                focus:border-[#76d64f]
              "
            />


            <select
              value={
                languageProficiency
              }
              onChange={(e) =>
                setLanguageProficiency(
                  e.target.value
                )
              }
              className="
                w-[105px]
                h-[30px]
                rounded-[9px]
                border
                border-gray-200
                bg-gray-50
                px-1
                text-[9px]
                outline-none
              "
            >

              {(
                currentQuestion
                  .proficiencyOptions ||
                []
              ).map(
                option => (

                  <option
                    key={option}
                    value={option}
                  >
                    {option}
                  </option>

                )
              )}

            </select>

          </div>

        )}


        {/* ====================================================
            BOTTOM ACTIONS
        ==================================================== */}

        <div
          className="
            mt-2
            flex
            items-center
            gap-1
          "
        >

          <button
            type="button"
            onClick={
              handleContinue
            }
            className="
              flex-1
              h-[28px]
              rounded-full
              bg-[#76d64f]
              text-[10px]
              font-bold
              text-black
              active:scale-95
            "
          >
            Save & Continue
          </button>


          <button
            type="button"
            onClick={(e) => {

              e.stopPropagation()

              onGoToProfile?.()

            }}
            className="
              h-[28px]
              px-3
              rounded-full
              bg-black
              text-white
              text-[9px]
              font-bold
              active:scale-95
              whitespace-nowrap
            "
          >
            Go to Profile
          </button>

        </div>

      </div>

    </div>

  )

}


export default Mobile_JobProfileCompletionCard