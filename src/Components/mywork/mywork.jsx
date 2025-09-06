import React from 'react'
import './mywork.css'
import Mywork_data from '../../assets/mywork_data.js'
const mywork = () => {
  return (
    <div id='work' className='mywork'>
      
      <div className="mywork-title">
        <h1>My latest work</h1>
      </div>

       <div className="mywork-container">
         {Mywork_data.map((work,index)=>{
      return <div>
              <h2 key={index}>{work.w_n0}</h2>
              <h2 key={index}>{work.w_name}</h2>
              <a href={work.w_link} target="_blank">
                  <img src={work.w_img} alt={work.w_name} />
              </a>
            
         </div>
})}
       </div>

       <div className="mywork-showmore">
        <p>Show More</p>
       </div>

    </div>
  )
}

export default mywork
