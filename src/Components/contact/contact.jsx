import React from 'react'
 
import './contact.css';
import email from '../../assets/email.png'
import Contact from '../../assets/contact.png'
import location from '../../assets/location.png'
const contact = () => {
    const [result, setResult] = React.useState("");

   const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1b280caa-7a4a-4e38-8ff3-29ebee35603c");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
      alert(data.message)
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  
  return (
    <div id='contact' className='contact'>

       <div className="contact-title">
        <h1>Get in touch</h1>

       </div>

       <div className="contact-section">

        <div className="contact-left">
            <h1>Let's talk</h1>
            <p> I am currently avialable to take on new projects, so feel free to touch in</p>

            <div className="contact-details">

                <div className="contact-detail">
                  <img src={email} alt="" />
                  <p>callishtiyaque9199@gmail.com</p>
                </div>

                  <div className="contact-detail">
                    <img src={Contact} alt="" />
                    <p>9835807268</p>
                </div>

                  <div className="contact-detail">
                    <img src={location} alt="" />
                    <p>location icon</p>
                </div>
            </div>
        </div>

       <form onSubmit={onSubmit} className='contact-right'>

       <label htmlFor="name">Your Name</label>
       <input type="text"  placeholder='enter your name' id='name'/>

       <label htmlFor="email">Your email</label>
       <input type="email"  placeholder='Enter your email' id='email'/>
 
 <label htmlFor="message">Write your message here</label>
 <textarea name="message" id="message" rows="7"  placeholder='Enter your message'></textarea>

 <div className="contact-submit">
    <button type='submit' className='btn'>Submit Now</button>
    </div>          
       </form>

       </div>
    </div>
  )
}

export default contact
