import React from 'react'

const BottomCard = () => {
  return (
    <div className='BottomCard-section'>
      <div className=' card-one'>
        <p>Services</p>
        <h5>
          Explain our full range of coaching training,and tennis experiences .
          From first serve to match point -- we've got the right Program for You
          .
        </h5>
        <button>
          Explore More <i class='ri-arrow-right-up-line'></i>{' '}
        </button>
      </div>
      <div className='card-two'>
        <h3>Training & Programs</h3>
        <div className='bottom'>
          <p>Programs designed for all ages and abilities</p>
          <i class='ri-arrow-right-up-line'></i>
        </div>
      </div>
      <div className='card-three'>
        <div className='top'>
        <h1>100+</h1>
        <h6>hour Court Rental</h6>
      </div>
      <div className='bottom'>
        <h1>
          Step into a pace built for players -- to grow , complete and thrive .
        </h1>
        <h2>
          <i class='ri-arrow-left-line'></i> <i class='ri-arrow-right-line'></i>
        </h2>
      </div>
      </div>
    </div>
  )
}

export default BottomCard
