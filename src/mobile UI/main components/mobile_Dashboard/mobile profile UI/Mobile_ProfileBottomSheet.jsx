import React from 'react'

function Mobile_ProfileBottomSheet({
  title,
  onClose,
  children,
  onSave,
}) {

  return (

    <div
      className="
        fixed
        inset-0
        z-[500]
        bg-black/35
        flex
        items-end
      "
      onClick={onClose}
    >

      {/* =================================================
          BOTTOM SHEET
      ================================================= */}

      <div
        className="
          relative
          w-full
          h-[75vh]
          max-h-[75vh]
          bg-[#f8f8f8]
          rounded-t-[28px]
          overflow-hidden
          shadow-2xl
          animate-slide-up
          flex
          flex-col
        "
        onClick={(e) =>
          e.stopPropagation()
        }
      >

        {/* =================================================
            HANDLE
        ================================================= */}

        <div
          className="
            flex
            justify-center
            pt-3
            pb-2
            shrink-0
            bg-white
          "
        >

          <div
            className="
              w-[48px]
              h-[5px]
              rounded-full
              bg-gray-300
            "
          />

        </div>


        {/* =================================================
            HEADER
        ================================================= */}

        <div
          className="
            px-5
            py-3
            flex
            items-center
            justify-between
            border-b
            border-gray-200
            bg-white
            shrink-0
          "
        >

          <h2
            className="
              text-[18px]
              font-bold
              text-black
              truncate
              pr-3
            "
          >
            {title}
          </h2>


          {/* =================================================
              BUTTONS
          ================================================= */}

          <div
            className="
              flex
              items-center
              gap-[8px]
              shrink-0
            "
          >

            {/* SAVE */}

            {onSave && (

              <button
                type="button"
                onClick={onSave}
                aria-label="Save"
                className="
                  h-[40px]
                  px-[18px]
                  rounded-full
                  bg-[#76d64f]
                  text-black
                  text-[14px]
                  font-bold
                  flex
                  items-center
                  justify-center
                  active:scale-95
                  transition-transform
                "
              >
                Save
              </button>

            )}


            {/* CLOSE */}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="
                w-[40px]
                h-[40px]
                rounded-full
                bg-gray-100
                text-gray-700
                text-[25px]
                leading-none
                flex
                items-center
                justify-center
                active:scale-90
                transition-transform
              "
            >
              ×
            </button>

          </div>

        </div>


        {/* =================================================
            SCROLLABLE FORM AREA
        ================================================= */}

        <div
          className="
            flex-1
            min-h-0
            overflow-y-auto
            px-5
            py-5
            overscroll-contain
          "
        >

          {children}

        </div>

      </div>

    </div>
  )
}

export default Mobile_ProfileBottomSheet