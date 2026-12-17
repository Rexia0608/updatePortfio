import NavBar from "./components/NavBar"
import SectionIntro from "./components/SectionIntro"
import SectionAbout from "./components/SectionAbout"
import SectionSkills from "./components/SectionSkills"
import SectionProjects from "./components/SectionProjects"
import SectionContact from "./components/SectionContact"
import SectionClientProjects from "./components/SectionClientProjects"
import Footer from "./components/Footer"
import "./styles/layouts.css"


function App() {

  return (
    <>
      <div className="wrapper">
        <NavBar/>
        <SectionIntro/>
        <SectionAbout/>
        <SectionSkills/>
        <SectionProjects/>
        <SectionClientProjects/>
        <SectionContact/>
        <Footer/>
      </div>
    </>
  )
}

export default App
