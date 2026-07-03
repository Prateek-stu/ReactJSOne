import React from 'react'

const Cards = () => {
  return (
    <div className='card-section'>
      <div className=' card-one'>
        <i class='ri-store-line'></i>
        <h2>
          professional Hard Courts with tournament-grade lighting & climate
          control -- pay in perfect conditions, in any season.{' '}
        </h2>
        <div className='bottom'>
          <i class='ri-toggle-fill'></i>
          <p>Game Mode</p>
        </div>
      </div>
      <div className='card-two'>
        <div>
          <p>Private & Group Lessons</p>
        </div>
      </div>
      <div className='card-three'>
        <div className='top'>
          <h1>100+</h1>
          <h6>Pro Coaches</h6>
          <p>
            Certified professional ready to boost your game from first serve to
            tournament level.
          </p>
        </div>
        <div className='bottom'>
          <div className='one'>
            <h6>Begginner</h6>
            <h6>55</h6>
          </div>
          <div>
            <h6>Begginner</h6>
            <h6>55</h6>
          </div>
          <div>
            <h6>Begginner</h6>
            <h6>55</h6>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cards
