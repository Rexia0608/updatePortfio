import NavBar from "./components/NavBar"
import SectionIntro from "./components/SectionIntro"
import SectionAbout from "./components/SectionAbout"
import SectionSkills from "./components/SectionSkills"
import SectionProjects from "./components/SectionProjects"
import SectionContact from "./components/SectionContact"
import SectionClientProjects from "./components/SectionClientProjects"
import Footer from "./components/Footer"


function App() {

  return (
    <>
      <div className="wrapper">
        <NavBar/>
        <SectionIntro/>
        <SectionAbout/>
        <SectionClientProjects/>
        <SectionProjects/>
        <SectionSkills />
        <SectionContact/>
        <Footer/>
      </div>
    </>
  )
}

export default App
