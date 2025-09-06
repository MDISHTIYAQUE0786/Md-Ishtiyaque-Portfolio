import React from 'react';
import './footer.css'
import userImg from '../../assets/user.png'
const footer = () => {
  return (
    <div className='footer'>

        <div className="footer-top">

            <div className="footer-top-left">
                <b>Have an idea? Let’s bring it to life</b>
            </div>

            <div className="footer-top-right">

                <div className="footer-email-input">
                    <img src={userImg} alt="" />

                    <input type="email"  placeholder='Enter your email'/>
                </div>
                 <div className="footer-subscribe">
                    Subscribe
                </div>
 
                 
            </div>

        </div>
        <hr />

         <div className="footer-bottom">
                <div className="footer-bottom-left">
                    &copy; 2025 Ishtiyaque.All rights reserved
                </div>
                <div className="footer-bottom-right">
                    <p>Term of services</p>
                    <p>Privacy policy</p>
                    <p>Connect with me</p>
                </div>

                 
            </div>
             
    </div>
  )
}

export default footer
