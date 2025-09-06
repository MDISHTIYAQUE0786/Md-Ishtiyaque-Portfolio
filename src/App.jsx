 import React from 'react'
 import Navbar from './Components/Navbar/Navbar.jsx'
 import Hero from './Components/Hero/Hero.jsx'
 import About from './Components/About/about.jsx'
 import Services from './Components/Services/services.jsx';
 import Mywork from './Components/mywork/mywork.jsx';
 import Contact from './Components/contact/contact.jsx';
 import Footer from './Components/footer/footer.jsx'
 const App = () => {
   return (
     <div>
       <Navbar/>
       <Hero/>
       <About/>
       <Services/>
       <Mywork/>
       <Contact/>
       <Footer/>
     </div>
   )
 }
 
 export default App
 