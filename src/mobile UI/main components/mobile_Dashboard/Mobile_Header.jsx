import React from 'react'

function Mobile_Header({
  onMenuClick,
  onPostJobClick,
  onProfileClick,
}) {

  return (

    <header className="w-full bg-yellow-400">

      <div className="
        h-[58px]
        px-3
        flex
        items-center
        justify-between
      ">

        {/* ================================================== */}
        {/* LEFT SECTION */}
        {/* ================================================== */}

        <div className="
          flex
          items-center
          gap-3
        ">

          {/* MENU BUTTON */}

          <button
            type="button"
            onClick={onMenuClick}
            className="
              w-9
              h-9
              bg-black
              rounded-lg
              flex
              flex-col
              items-center
              justify-center
              gap-[4px]
              active:scale-95
              transition-transform
            "
          >

            <span className="
              w-5
              h-[2px]
              bg-white
              rounded-full
            " />

            <span className="
              w-5
              h-[2px]
              bg-white
              rounded-full
            " />

            <span className="
              w-5
              h-[2px]
              bg-white
              rounded-full
            " />

          </button>


          {/* WEBSITE NAME */}

          <div className="leading-none">

            <h1 className="
              text-[17px]
              font-extrabold
              text-black
            ">
              Work Station
            </h1>

            <p className="
              mt-[3px]
              text-[7px]
              font-medium
              text-black
            ">
              Find your Dream Job
            </p>

          </div>

        </div>


        {/* ================================================== */}
        {/* RIGHT SECTION */}
        {/* ================================================== */}

        <div className="
          flex
          items-center
          gap-2
        ">

          {/* POST JOB */}

          <button
            type="button"
            onClick={onPostJobClick}
            className="
              flex
              items-center
              gap-1
              bg-black
              text-white
              rounded-full
              px-3
              py-[5px]
              text-[10px]
              font-bold
              active:scale-95
              transition-transform
            "
          >

            Post Jobs

            <span className="
              bg-yellow-400
              text-black
              rounded-full
              px-[4px]
              py-[1px]
              text-[9px]
              font-extrabold
            ">
              Free
            </span>

          </button>


          {/* PROFILE BUTTON */}

          <button
            type="button"
            onClick={onProfileClick}
            className="
              w-9
              h-9
              bg-black
              text-white
              rounded-full
              flex
              items-center
              justify-center
              active:scale-95
              transition-transform
              shadow-sm
            "
            aria-label="Profile"
          >

            <span className="text-[17px]">
              👤
            </span>

          </button>

        </div>

      </div>

    </header>

  )
}

export default Mobile_Header