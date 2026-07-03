import React from 'react'

const Navbar = () => {
  return (
    <div className='nav'>
      <h1 className='logo'>Horizon Courts</h1>
      <div className='links'>
        <a href=''>About US</a>
        <a href=''>Serices</a>
        <a href=''>Coaches</a>
        <a href=''>Events</a>
        <a href=''>Contacts</a>
      </div>
      <button>
        Book Now <i class="ri-arrow-right-up-line"></i>
      </button>
    </div>
  )
}
export default Navbar
