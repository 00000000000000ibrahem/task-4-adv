
import { Route, Routes } from "react-router-dom"
import Header from "./Header/Header"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Service from "./Pages/Service"
import Newproperty from "./Pages/Newproperty"
import Contact from "./Pages/Contact"
import Residential from "./Home/Residential"
import Commercial from "./Home/Commercial"
import Agriculture from "./Home/Agriculture"
import Industrial from "./Home/Industrial"
function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}>
        <Route path="Residential" element={<Residential/>}/>
        <Route path="Commercial" element={<Commercial/>}/>
        <Route path="Agriculture" element={<Agriculture/>}/>
        <Route path="Industrial" element={<Industrial/>}/>
        </Route>
        <Route path="/About" element={<About/>}/>
        <Route path="/Service" element={<Service/>}/>
        <Route path="/NewProperty" element={<Newproperty/>}/>
        <Route path="/Contact" element={<Contact/>}/>
      </Routes>
    </>
    
  )
}

export default App
