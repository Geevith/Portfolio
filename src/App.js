import Navbar from './navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './App.css';
import Home from './Home';
import Projects from './projects';
import Academics from './academics';
import Contact from './contact';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/projects' element={<Projects/>}/>
          <Route path='/academics' element={<Academics/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
        
      </BrowserRouter>
    </div>
  );
}

export default App;
