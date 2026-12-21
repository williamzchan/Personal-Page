import styles from "./App.module.css";
import Me  from "./Components /Me/Me.tsx";
import Navbar from "./Components /Navbar/Navbar.tsx";
import About from "./Components /About/About.tsx";
import Contact from "./Components /Contact/Contact.tsx";
import Experience from "./Components /Experience/Experience.tsx";
import Projects from "./Components /Projects/Projects.jsx";

function App() {
  return (
    <div className={styles.App}>
      <Navbar />
      <Me/>
      <About/>
      <Experience/>
      <Projects/>
      <Contact/>
      
    </div>
  );
}

export default App;