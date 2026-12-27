import AboutMe from './components/AboutMe'
import Footer from './components/Footer'
import HardSkill from './components/HardSkill'
import Header from './components/Header'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import SocialLinks from './components/SocialLinks'
import SoftSkill from './components/SoftSkill'

function App() {
  return (
    <div id="home">
      <Navbar/>
      <Header/>
      <SocialLinks/>
      <AboutMe/>
      <HardSkill/>
      <SoftSkill/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
