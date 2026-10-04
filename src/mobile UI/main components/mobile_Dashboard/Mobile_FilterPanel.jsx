import React, { useState } from 'react'

function Mobile_FilterPanel({
  onClose,
  selectedFilters,
  onFilterChange,
  onClear,

  locations,
  categories,
  workModes,
  employmentTypes,
  shifts,
  experiences,
  genders,
}) {

  const [activeFilter, setActiveFilter] = useState('Date Posted')


  // =====================================================
  // FILTER MENU
  // =====================================================

  const filters = [
    'Date Posted',
    'Location',
    'Salary',
    'Work Mode',
    'Work Type',
    'Work Shift',
    'Department',
    'Experience',
    'Gender',
    'Sort By',
  ]


  // =====================================================
  // DATE OPTIONS
  // =====================================================

  const dateOptions = [
    'All',
    'Last 24 hours',
    'Last 3 days',
    'Last 7 days',
  ]


  // =====================================================
  // SALARY OPTIONS
  // =====================================================

  const salaryOptions = [
    'All',
    'Below ₹15,000',
    '₹15,000 - ₹25,000',
    '₹25,000 - ₹40,000',
    'Above ₹40,000',
  ]


  // =====================================================
  // EXPERIENCE OPTIONS
  // =====================================================

  const experienceOptions = [
    ...experiences,
  ]


  // =====================================================
  // APPLY HANDLER
  // =====================================================

  const handleApply = () => {
    onClose()
  }


  // =====================================================
  // RADIO OPTION COMPONENT
  // =====================================================

  const FilterOption = ({
    name,
    value,
    checked,
    onChange,
  }) => {

    return (
      <label
        className="
          flex
          items-center
          gap-3
          min-h-[42px]
          py-1
          cursor-pointer
        "
      >

        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          className="
            appearance-none
            shrink-0
            w-[20px]
            h-[20px]
            rounded-full
            border-2
            border-gray-400
            checked:border-black
            checked:bg-black
            relative
          "
        />

        <span className="
          text-[13px]
          text-black
          leading-4
        ">
          {value}
        </span>

      </label>
    )
  }


  // =====================================================
  // DATE POSTED
  // =====================================================

  const renderDatePosted = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Date Posted
      </h3>

      <div className="space-y-1">

        {dateOptions.map(option => (

          <FilterOption
            key={option}
            name="datePosted"
            value={option}
            checked={
              selectedFilters.datePosted === option
            }
            onChange={() =>
              onFilterChange(
                'datePosted',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // LOCATION
  // =====================================================

  const renderLocation = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Location
      </h3>

      <div className="space-y-1">

        {locations.map(option => (

          <FilterOption
            key={option}
            name="location"
            value={option}
            checked={
              selectedFilters.location === option
            }
            onChange={() =>
              onFilterChange(
                'location',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // SALARY
  // =====================================================

  const renderSalary = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Salary
      </h3>

      <div className="space-y-1">

        {salaryOptions.map(option => (

          <FilterOption
            key={option}
            name="salary"
            value={option}
            checked={
              selectedFilters.salary === option
            }
            onChange={() =>
              onFilterChange(
                'salary',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // WORK MODE
  // =====================================================

  const renderWorkMode = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Work Mode
      </h3>

      <div className="space-y-1">

        {workModes.map(option => (

          <FilterOption
            key={option}
            name="workMode"
            value={option}
            checked={
              selectedFilters.workMode === option
            }
            onChange={() =>
              onFilterChange(
                'workMode',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // WORK TYPE
  // =====================================================

  const renderWorkType = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Work Type
      </h3>

      <div className="space-y-1">

        {employmentTypes.map(option => (

          <FilterOption
            key={option}
            name="employmentType"
            value={option}
            checked={
              selectedFilters.employmentType === option
            }
            onChange={() =>
              onFilterChange(
                'employmentType',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // WORK SHIFT
  // =====================================================

  const renderWorkShift = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Work Shift
      </h3>

      <div className="space-y-1">

        {shifts.map(option => (

          <FilterOption
            key={option}
            name="shift"
            value={option}
            checked={
              selectedFilters.shift === option
            }
            onChange={() =>
              onFilterChange(
                'shift',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // DEPARTMENT
  // =====================================================

  const renderDepartment = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Department
      </h3>

      <div className="space-y-1">

        {categories.map(option => (

          <FilterOption
            key={option}
            name="category"
            value={option}
            checked={
              selectedFilters.category === option
            }
            onChange={() =>
              onFilterChange(
                'category',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // EXPERIENCE
  // =====================================================

  const renderExperience = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Experience
      </h3>

      <div className="space-y-1">

        {experienceOptions.map(option => (

          <FilterOption
            key={option}
            name="experience"
            value={option}
            checked={
              selectedFilters.experience === option
            }
            onChange={() =>
              onFilterChange(
                'experience',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // GENDER
  // =====================================================

  const renderGender = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Gender
      </h3>

      <div className="space-y-1">

        {genders.map(option => (

          <FilterOption
            key={option}
            name="gender"
            value={option}
            checked={
              selectedFilters.gender === option
            }
            onChange={() =>
              onFilterChange(
                'gender',
                option
              )
            }
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // SORT BY
  // =====================================================

  const renderSortBy = () => (

    <div>

      <h3 className="
        text-[15px]
        font-bold
        text-black
        mb-3
      ">
        Sort By
      </h3>

      <div className="space-y-1">

        {[
          'Newest first',
          'Oldest first',
          'Salary: High to Low',
          'Salary: Low to High',
        ].map(option => (

          <FilterOption
            key={option}
            name="sortBy"
            value={option}
            checked={false}
            onChange={() => {}}
          />

        ))}

      </div>

    </div>
  )


  // =====================================================
  // ACTIVE CONTENT
  // =====================================================

  const renderContent = () => {

    switch (activeFilter) {

      case 'Date Posted':
        return renderDatePosted()

      case 'Location':
        return renderLocation()

      case 'Salary':
        return renderSalary()

      case 'Work Mode':
        return renderWorkMode()

      case 'Work Type':
        return renderWorkType()

      case 'Work Shift':
        return renderWorkShift()

      case 'Department':
        return renderDepartment()

      case 'Experience':
        return renderExperience()

      case 'Gender':
        return renderGender()

      case 'Sort By':
        return renderSortBy()

      default:
        return null
    }

  }


  return (
    <>

      {/* =====================================================
          OVERLAY
      ===================================================== */}

      <div
        className="
          fixed
          inset-0
          z-40
          bg-black/40
          backdrop-blur-[1px]
        "
        onClick={onClose}
      />


      {/* =====================================================
          BOTTOM FILTER PANEL
      ===================================================== */}

      <div className="
        fixed
        bottom-0
        left-0
        right-0
        z-50
        h-[78vh]
        sm:h-[70vh]
        bg-white
        rounded-t-[22px]
        shadow-2xl
        overflow-hidden
        flex
        flex-col
      ">


        {/* =================================================
            PANEL HEADER
        ================================================= */}

        <div className="
          shrink-0
          h-[58px]
          px-4
          border-b
          border-gray-200
          flex
          items-center
          justify-between
          bg-white
        ">

          <div className="flex items-center gap-2">

            <h2 className="
              text-[17px]
              font-bold
              text-black
            ">
              Filters
            </h2>

          </div>


          <button
            type="button"
            onClick={onClose}
            className="
              w-[32px]
              h-[32px]
              rounded-full
              bg-gray-100
              flex
              items-center
              justify-center
              text-[18px]
              text-black
              active:scale-95
            "
          >
            ×
          </button>

        </div>


        {/* =================================================
            FILTER CONTENT
        ================================================= */}

        <div className="
          flex
          flex-1
          min-h-0
        ">


          {/* ===============================================
              LEFT MENU
          =============================================== */}

          <div className="
            w-[125px]
            sm:w-[150px]
            shrink-0
            bg-gray-100
            overflow-y-auto
            scrollbar-hide
            py-2
          ">

            {filters.map(filter => (

              <button
                key={filter}
                type="button"
                onClick={() =>
                  setActiveFilter(filter)
                }
                className={`
                  relative
                  w-full
                  min-h-[48px]
                  px-3
                  text-left
                  text-[12px]
                  sm:text-[13px]
                  font-semibold
                  transition-colors
                  ${
                    activeFilter === filter
                      ? 'bg-white text-black'
                      : 'text-gray-600'
                  }
                `}
              >

                {/* Active indicator */}

                {activeFilter === filter && (

                  <span className="
                    absolute
                    left-0
                    top-1/2
                    -translate-y-1/2
                    w-[3px]
                    h-[28px]
                    bg-[#76d64f]
                    rounded-r-full
                  " />

                )}

                {filter}

              </button>

            ))}

          </div>


          {/* ===============================================
              RIGHT OPTIONS
          =============================================== */}

          <div className="
            flex-1
            min-w-0
            bg-white
            overflow-y-auto
            px-4
            py-5
            scrollbar-hide
          ">

            {renderContent()}

          </div>

        </div>


        {/* =================================================
            BOTTOM ACTION BAR
        ================================================= */}

        <div className="
          shrink-0
          h-[65px]
          px-4
          border-t
          border-gray-200
          bg-white
          flex
          items-center
          justify-between
          gap-4
        ">

          <button
            type="button"
            onClick={onClear}
            className="
              flex-1
              h-[40px]
              rounded-full
              border
              border-gray-300
              text-[13px]
              font-semibold
              text-black
              active:scale-[0.98]
            "
          >
            Clear All
          </button>


          <button
            type="button"
            onClick={handleApply}
            className="
              flex-1
              h-[40px]
              rounded-full
              bg-[#76d64f]
              text-[14px]
              font-bold
              text-black
              active:scale-[0.98]
            "
          >
            Apply Filters
          </button>

        </div>

      </div>

    </>
  )
}

export default Mobile_FilterPanel