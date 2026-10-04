import React from 'react'

function Mobile_Bottom_Navigation({
  activeTab = 'home',
  onHomeClick,
  onJobsClick,
  onProfileClick,
}) {
  return (
    <nav
      className="
        fixed
        bottom-0
        left-0
        right-0
        z-[200]
        h-[65px]
        bg-[#fffde8]
        border-t
        border-gray-200
        shadow-[0_-3px_12px_rgba(0,0,0,0.08)]
      "
    >
      <div className="h-full flex items-center">

        {/* HOME */}
        <button
          type="button"
          onClick={onHomeClick}
          className="
            flex-1
            h-full
            flex
            flex-col
            items-center
            justify-center
            gap-[3px]
          "
        >
          <span
            className="
              w-[34px]
              h-[34px]
              rounded-full
              bg-[#1475b5]
              flex
              items-center
              justify-center
            "
          >
            <span className="text-white text-[16px]">
              ⌂
            </span>
          </span>

          <span className="text-[10px] font-semibold text-black">
            Home
          </span>
        </button>


        {/* JOBS */}
        <button
          type="button"
          onClick={onJobsClick}
          className="
            flex-1
            h-full
            flex
            flex-col
            items-center
            justify-center
            gap-[3px]
          "
        >
          <span
            className="
              w-[34px]
              h-[34px]
              rounded-full
              bg-[#1475b5]
              flex
              items-center
              justify-center
            "
          >
            <span className="text-white text-[15px]">
              💼
            </span>
          </span>

          <span className="text-[10px] font-semibold text-black">
            Jobs
          </span>
        </button>


        {/* PROFILE */}
        <button
          type="button"
          onClick={onProfileClick}
          className="
            flex-1
            h-full
            flex
            flex-col
            items-center
            justify-center
            gap-[3px]
          "
        >
          <span
            className="
              w-[34px]
              h-[34px]
              rounded-full
              bg-[#1475b5]
              flex
              items-center
              justify-center
            "
          >
            <span className="text-white text-[15px]">
              👤
            </span>
          </span>

          <span className="text-[10px] font-semibold text-black">
            Profile
          </span>
        </button>

      </div>
    </nav>
  )
}

export default Mobile_Bottom_Navigation