import React from 'react'

import Mobile_Sidebar_Profile from './Mobile_Sidebar_Profile'



function Mobile_Sidebar({
  isOpen,
  onClose,
  onProfileClick,
  onHomeClick,
  onJobsClick,
  onPrivacyPolicyClick,
  onContactUsClick,
  onAboutClick,
  onDeveloperDetailsClick,
}) {

  if (!isOpen) return null


  const menuItems = [
    'Home',
    'Jobs',
    'Privacy policy',
    'Contact us',
    'About',
    'Developer Details',
    
  ]

const handleMenuClick = (item) => {

  // ========================================
  // HOME
  // ========================================

  if (item === 'Home') {
    onClose()
    onHomeClick?.()
    return
  }


  // ========================================
  // JOBS
  // ========================================

  if (item === 'Jobs') {
    onClose()
    onJobsClick?.()
    return
  }


  if (item === 'Privacy policy') {
  onClose()
  onPrivacyPolicyClick?.()
  return
}

if (item === 'Contact us') {
  onClose()
  onContactUsClick?.()
  return
}

if (item === 'About') {
  onClose()
  onAboutClick?.()
  return
}

if (item === 'Developer Details') {
  onClose()
  onDeveloperDetailsClick?.()
  return
}


}


  return (

    <>

      {/* =====================================================
          BACKGROUND OVERLAY
      ===================================================== */}

      <div
        className="
          fixed
          inset-0
          z-[90]
          bg-black/20
        "
        onClick={onClose}
      />


      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside
        className="
          fixed
          top-0
          left-0
          bottom-0
          z-[100]
          w-[244px]
          bg-[#fffde8]
          shadow-xl
          flex
          flex-col
        "
      >

        {/* ===================================================
            PROFILE SECTION
        =================================================== */}

        <Mobile_Sidebar_Profile
          onClose={onClose}
          onProfileClick={onProfileClick}
        />


        {/* ===================================================
            MENU
        =================================================== */}

        <nav className="flex-1 px-3 pt-3">

          <div className="space-y-1">

            {menuItems.map((item) => (

              <button
                key={item}
                type="button"
                onClick={() => handleMenuClick(item)}
                className="
                  w-full
                  min-h-[47px]
                  flex
                  items-center
                  gap-3
                  text-left
                  rounded-lg
                  px-1
                  hover:bg-yellow-100
                  transition
                "
              >

                {/* Blue Circle */}

                <span
                  className="
                    w-[34px]
                    h-[34px]
                    shrink-0
                    rounded-full
                    bg-[#1475b5]
                    flex
                    items-center
                    justify-center
                  "
                >

                  <span
                    className="
                      w-[13px]
                      h-[13px]
                      rounded-full
                      bg-[#9ed9f5]
                    "
                  />

                </span>


                {/* Menu Name */}

                <span
                  className="
                    text-[13px]
                    font-semibold
                    text-black
                  "
                >
                  {item}
                </span>

              </button>

            ))}

          </div>

        </nav>


        {/* ===================================================
            LOGOUT
        =================================================== */}

        <div className="px-3 pb-3">

          <button
            type="button"
            onClick={onClose}
            className="
              w-full
              min-h-[47px]
              flex
              items-center
              gap-3
              text-left
              rounded-lg
              px-1
              hover:bg-yellow-100
            "
          >

            <span
              className="
                w-[34px]
                h-[34px]
                shrink-0
                rounded-full
                bg-[#1475b5]
                flex
                items-center
                justify-center
              "
            >

              <span
                className="
                  w-[13px]
                  h-[13px]
                  rounded-full
                  bg-[#9ed9f5]
                "
              />

            </span>


            <span
              className="
                text-[13px]
                font-semibold
                text-black
              "
            >
              Logout
            </span>

          </button>

        </div>

      </aside>

    </>
  )
}


export default Mobile_Sidebar