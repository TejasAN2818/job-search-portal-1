import React, {
  useMemo,
  useState,
  useEffect,
  useRef,
} from 'react'

import Mobile_FilterPanel from './Mobile_FilterPanel'
import Job_Data from '../../../inputs/overall/Job_Data'


function Mobile_Filter({ selectedFilters, setSelectedFilters }) {

  // =====================================================
  // STATE
  // =====================================================

  const [showFilterPanel, setShowFilterPanel] = useState(false)

  const [openDropdown, setOpenDropdown] = useState(null)

  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
  })

  const dropdownRef = useRef(null)

  // Only the scrollable filter buttons use this ref
  const filterBarRef = useRef(null)


  


  // =====================================================
  // FILTER OPTIONS FROM JOB DATA
  // =====================================================

  const locations = useMemo(() => [
    'All',
    ...new Set(
      Job_Data
        .map(job => job.location)
        .filter(Boolean)
    ),
  ], [])


  const categories = useMemo(() => [
    'All',
    ...new Set(
      Job_Data
        .map(job => job.category)
        .filter(Boolean)
    ),
  ], [])


  const workModes = useMemo(() => [
    'All',
    ...new Set(
      Job_Data
        .map(job => job.workMode)
        .filter(Boolean)
    ),
  ], [])


  const employmentTypes = useMemo(() => [
    'All',
    ...new Set(
      Job_Data
        .map(job => job.employmentType)
        .filter(Boolean)
    ),
  ], [])


  const shifts = useMemo(() => [
    'All',
    ...new Set(
      Job_Data
        .map(job => job.sfift)
        .filter(Boolean)
    ),
  ], [])


  const experiences = useMemo(() => [
    'All',
    ...new Set(
      Job_Data
        .map(job => job.workExperience)
        .filter(Boolean)
    ),
  ], [])


  const genders = useMemo(() => [
    'All',
    ...new Set(
      Job_Data
        .map(job => job.gender)
        .filter(Boolean)
    ),
  ], [])


  // =====================================================
  // FILTER COUNT
  // =====================================================

  const activeFilterCount =
    Object.values(selectedFilters)
      .filter(value => value !== 'All')
      .length


  // =====================================================
  // CHANGE FILTER
  // =====================================================

  const handleFilterChange = (
    filterName,
    value
  ) => {

    setSelectedFilters(prev => ({
      ...prev,
      [filterName]: value,
    }))

    // Close dropdown after selecting
    setOpenDropdown(null)
  }


  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const handleClearFilters = () => {

    setSelectedFilters({
      datePosted: 'All',
      location: 'All',
      salary: 'All',
      workMode: 'All',
      employmentType: 'All',
      shift: 'All',
      category: 'All',
      experience: 'All',
      gender: 'All',
    })

    setOpenDropdown(null)
  }


  // =====================================================
  // OPEN / CLOSE DROPDOWN
  // =====================================================

  const toggleDropdown = (
    filter,
    event
  ) => {

    // Same button clicked again
    if (openDropdown === filter) {

      setOpenDropdown(null)

      return
    }


    const button =
      event.currentTarget

    const rect =
      button.getBoundingClientRect()


    // ===================================================
    // DROPDOWN WIDTH
    // ===================================================

    const dropdownWidth = 190

    const screenPadding = 8


    // ===================================================
    // CALCULATE LEFT POSITION
    // ===================================================

    let left = rect.left


    // Keep dropdown inside screen
    if (
      left + dropdownWidth >
      window.innerWidth - screenPadding
    ) {

      left =
        window.innerWidth -
        dropdownWidth -
        screenPadding
    }


    // Prevent going outside left
    if (
      left < screenPadding
    ) {

      left = screenPadding
    }


    // ===================================================
    // CALCULATE TOP POSITION
    // ===================================================

    const dropdownGap = 5


    setDropdownPosition({
      top: rect.bottom + dropdownGap,
      left,
    })


    setOpenDropdown(filter)
  }


  // =====================================================
  // CLOSE DROPDOWN WHEN SCROLLING
  // =====================================================

  useEffect(() => {

    if (!openDropdown) {
      return
    }


    const closeDropdown = () => {
      setOpenDropdown(null)
    }


    // Vertical / horizontal scrolling
    window.addEventListener(
      'scroll',
      closeDropdown,
      true
    )


    // Touch movement
    window.addEventListener(
      'touchmove',
      closeDropdown,
      {
        passive: true,
      }
    )


    // Mouse wheel
    window.addEventListener(
      'wheel',
      closeDropdown,
      {
        passive: true,
      }
    )


    return () => {

      window.removeEventListener(
        'scroll',
        closeDropdown,
        true
      )


      window.removeEventListener(
        'touchmove',
        closeDropdown
      )


      window.removeEventListener(
        'wheel',
        closeDropdown
      )
    }

  }, [openDropdown])


  // =====================================================
  // CLOSE DROPDOWN WHEN TOUCHING OUTSIDE
  // =====================================================

  useEffect(() => {

    if (!openDropdown) {
      return
    }


    const handleOutsideClick = (
      event
    ) => {

      const target =
        event.target


      // Click inside dropdown
      if (
        dropdownRef.current &&
        dropdownRef.current.contains(target)
      ) {

        return
      }


      // Click inside scrollable filter buttons
      if (
        filterBarRef.current &&
        filterBarRef.current.contains(target)
      ) {

        return
      }


      // Click anywhere else
      setOpenDropdown(null)
    }


    document.addEventListener(
      'mousedown',
      handleOutsideClick
    )


    document.addEventListener(
      'touchstart',
      handleOutsideClick
    )


    return () => {

      document.removeEventListener(
        'mousedown',
        handleOutsideClick
      )


      document.removeEventListener(
        'touchstart',
        handleOutsideClick
      )
    }

  }, [openDropdown])


  // =====================================================
  // OPEN FULL FILTER PANEL
  // =====================================================

  const openFullFilterPanel = () => {

    // Close small dropdown
    setOpenDropdown(null)

    // Open full filter panel
    setShowFilterPanel(true)
  }


  // =====================================================
  // BUTTON STYLE
  // =====================================================

  const getButtonClass = (
    filterName
  ) => {

    const value =
      selectedFilters[filterName]


    return `
      shrink-0
      h-[34px]
      px-3
      rounded-xl
      text-[11px]
      font-semibold
      whitespace-nowrap
      transition-all
      active:scale-95

      ${
        value !== 'All'
          ? 'bg-black text-white'
          : 'bg-gray-100 text-black'
      }
    `
  }


  // =====================================================
  // DROPDOWN CONTAINER STYLE
  // =====================================================

  const dropdownClass = `
    fixed
    z-[9999]
    bg-white
    border
    border-gray-200
    rounded-xl
    shadow-[0_8px_24px_rgba(0,0,0,0.14)]
    p-1.5
    max-h-[220px]
    overflow-y-auto
  `


  // =====================================================
  // DROPDOWN OPTION
  // =====================================================

  const DropdownOption = ({
    filterName,
    option,
  }) => {

    const selected =
      selectedFilters[filterName] === option


    return (
      <button
        type="button"

        onClick={() =>
          handleFilterChange(
            filterName,
            option
          )
        }

        className={`
          w-full
          min-h-[30px]
          px-2.5
          py-1.5
          rounded-lg
          text-[11px]
          leading-4
          text-left
          whitespace-nowrap
          transition-all
          active:scale-[0.98]

          ${
            selected
              ? 'bg-black text-white font-semibold'
              : 'text-gray-700 hover:bg-gray-100'
          }
        `}
      >

        {option}

      </button>
    )
  }


  // =====================================================
  // DROPDOWN HEADER
  // =====================================================

  const DropdownHeader = ({
    children,
  }) => {

    return (
      <div className="
        px-2.5
        pt-1
        pb-1.5
        text-[10px]
        font-bold
        text-gray-400
        uppercase
        tracking-wide
      ">

        {children}

      </div>
    )
  }


  // =====================================================
  // DROPDOWN CONTENT
  // =====================================================

  const renderDropdown = () => {

    if (!openDropdown) {
      return null
    }


    // ===================================================
    // DATE POSTED
    // ===================================================

    if (
      openDropdown === 'datePosted'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[175px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Date Posted
          </DropdownHeader>


          {[
            'All',
            'Last 24 hours',
            'Last 3 days',
            'Last 7 days',
          ].map(option => (

            <DropdownOption
              key={option}
              filterName="datePosted"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // LOCATION
    // ===================================================

    if (
      openDropdown === 'location'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[200px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Location
          </DropdownHeader>


          {locations.map(option => (

            <DropdownOption
              key={option}
              filterName="location"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // SALARY
    // ===================================================

    if (
      openDropdown === 'salary'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[195px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Salary
          </DropdownHeader>


          {[
            'All',
            'Below ₹15,000',
            '₹15,000 - ₹25,000',
            '₹25,000 - ₹40,000',
            'Above ₹40,000',
          ].map(option => (

            <DropdownOption
              key={option}
              filterName="salary"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // WORK MODE
    // ===================================================

    if (
      openDropdown === 'workMode'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[175px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Work Mode
          </DropdownHeader>


          {workModes.map(option => (

            <DropdownOption
              key={option}
              filterName="workMode"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // WORK TYPE
    // ===================================================

    if (
      openDropdown === 'employmentType'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[175px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Work Type
          </DropdownHeader>


          {employmentTypes.map(option => (

            <DropdownOption
              key={option}
              filterName="employmentType"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // SHIFT
    // ===================================================

    if (
      openDropdown === 'shift'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[170px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Work Shift
          </DropdownHeader>


          {shifts.map(option => (

            <DropdownOption
              key={option}
              filterName="shift"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // DEPARTMENT
    // ===================================================

    if (
      openDropdown === 'category'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[175px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Department
          </DropdownHeader>


          {categories.map(option => (

            <DropdownOption
              key={option}
              filterName="category"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // EXPERIENCE
    // ===================================================

    if (
      openDropdown === 'experience'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[180px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Experience
          </DropdownHeader>


          {experiences.map(option => (

            <DropdownOption
              key={option}
              filterName="experience"
              option={option}
            />

          ))}

        </div>
      )
    }


    // ===================================================
    // GENDER
    // ===================================================

    if (
      openDropdown === 'gender'
    ) {

      return (
        <div
          ref={dropdownRef}
          className={`
            ${dropdownClass}
            w-[160px]
          `}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
          }}
        >

          <DropdownHeader>
            Gender
          </DropdownHeader>


          {genders.map(option => (

            <DropdownOption
              key={option}
              filterName="gender"
              option={option}
            />

          ))}

        </div>
      )
    }


    return null
  }


  // =====================================================
  // RETURN
  // =====================================================

  return (
    <>

      {/* =================================================
          FILTER BAR
      ================================================= */}

      <div className="
        relative
        z-[60]
        w-full
        bg-white
        border-b
        border-gray-200
      ">


        {/* ===============================================
            FIXED FILTER ICON + SCROLLABLE BUTTONS
        =============================================== */}

        <div className="
          h-[52px]
          w-full
          flex
          items-center
          bg-white
        ">


          {/* =============================================
              FIXED FILTER ICON
          ============================================= */}

          <div className="
            shrink-0
            w-[50px]
            h-full
            flex
            items-center
            justify-center
            bg-white
            z-[70]
            border-r
            border-gray-100
          ">

            <button
              type="button"
              onClick={openFullFilterPanel}
              className="
                relative
                w-[34px]
                h-[34px]
                shrink-0
                bg-black
                rounded-xl
                flex
                items-center
                justify-center
                active:scale-95
                transition-transform
              "
            >

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
              >

                <path
                  d="
                    M4 5H20
                    L14 12V18
                    L10 20V12L4 5Z
                  "
                  fill="white"
                />

              </svg>


              {/* ACTIVE FILTER COUNT */}

              {activeFilterCount > 0 && (

                <span className="
                  absolute
                  -top-1
                  -right-1
                  min-w-[17px]
                  h-[17px]
                  px-1
                  bg-[#76d64f]
                  rounded-full
                  text-[9px]
                  font-bold
                  flex
                  items-center
                  justify-center
                  text-black
                  border
                  border-white
                ">

                  {activeFilterCount}

                </span>

              )}

            </button>

          </div>


          {/* =============================================
              HORIZONTAL SCROLLABLE FILTER BUTTONS
          ============================================= */}

          <div
            ref={filterBarRef}
            className="
              flex-1
              min-w-0
              h-[52px]
              px-2
              flex
              items-center
              gap-2
              overflow-x-auto
              scrollbar-hide
            "
          >


            {/* =========================================
                DATE POSTED
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'datePosted',
                  e
                )
              }

              className={
                getButtonClass(
                  'datePosted'
                )
              }
            >

              Date Posted

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                LOCATION
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'location',
                  e
                )
              }

              className={
                getButtonClass(
                  'location'
                )
              }
            >

              Location

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                SALARY
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'salary',
                  e
                )
              }

              className={
                getButtonClass(
                  'salary'
                )
              }
            >

              Salary

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                WORK MODE
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'workMode',
                  e
                )
              }

              className={
                getButtonClass(
                  'workMode'
                )
              }
            >

              Work Mode

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                WORK TYPE
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'employmentType',
                  e
                )
              }

              className={
                getButtonClass(
                  'employmentType'
                )
              }
            >

              Work Type

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                SHIFT
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'shift',
                  e
                )
              }

              className={
                getButtonClass(
                  'shift'
                )
              }
            >

              Shift

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                DEPARTMENT
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'category',
                  e
                )
              }

              className={
                getButtonClass(
                  'category'
                )
              }
            >

              Department

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                EXPERIENCE
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'experience',
                  e
                )
              }

              className={
                getButtonClass(
                  'experience'
                )
              }
            >

              Experience

              <span className="ml-1">
                ⌄
              </span>

            </button>


            {/* =========================================
                GENDER
            ========================================= */}

            <button
              type="button"

              onClick={(e) =>
                toggleDropdown(
                  'gender',
                  e
                )
              }

              className={
                getButtonClass(
                  'gender'
                )
              }
            >

              Gender

              <span className="ml-1">
                ⌄
              </span>

            </button>

          </div>

        </div>


        {/* =================================================
            DROPDOWN

            Outside the horizontal scrolling container
        ================================================= */}

        {renderDropdown()}

      </div>


      {/* =================================================
          FULL FILTER PANEL
      ================================================= */}

      {showFilterPanel && (

        <Mobile_FilterPanel

          onClose={() => {

            setOpenDropdown(null)

            setShowFilterPanel(false)

          }}

          selectedFilters={
            selectedFilters
          }

          onFilterChange={
            handleFilterChange
          }

          onClear={
            handleClearFilters
          }

          locations={
            locations
          }

          categories={
            categories
          }

          workModes={
            workModes
          }

          employmentTypes={
            employmentTypes
          }

          shifts={
            shifts
          }

          experiences={
            experiences
          }

          genders={
            genders
          }

        />

      )}

    </>
  )
}


export default Mobile_Filter