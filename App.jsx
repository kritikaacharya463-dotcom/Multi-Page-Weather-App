import { BrowserRouter as Router, Route,Routes } from "react-router-dom";
import Home from './Home'
import Contact from './Contact.jsx'
import Navbar from './Navbar'
import About from './About'

export default function App() {

  return(
<Router>
<Navbar />
<Routes>
  <Route path="/" element={<Home />}> </Route>
  <Route path="/about" element={<About />}> </Route>
   <Route path="/contact" element={<Contact />}> </Route>
</Routes>

</Router>
  );
}
