import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import { useEffect, useState } from 'react';
import Alert from './components/Alert';
import { useFormState } from 'react-dom';
import About from './components/About';

import {
  BrowserRouter as Router, Route, Routes
} from 'react-router-dom';

function App() {
   

  const[mode, setMode] = useState('light');

  const[alert, setAlert] = useState(null);

  const showAlert = (message, type) =>{
    setAlert({
      msg : message,
      type: type
    });

    setTimeout(() => setAlert(null), 1500);
  }

  const removeBodyClasses = () => {
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-success');
    document.body.classList.remove('bg-primary');
    document.body.classList.remove('bg-secondary');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-danger');
  }

  const toggleMode = (cls) =>{
    removeBodyClasses();       
    document.body.classList.add('bg-'+ cls);
    if(mode === 'dark'){
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert('Light Mode has been enabled','success');
      document.title = "TextUtils - Light Mode";

      // setInterval(()=>{
      //   document.title='TextUtils is amazing!!';
      // },2000);


      // setInterval(()=>{
      //   document.title='Install TextUtils now';
      // },1500);
    }
    else{
      setMode('dark');
      document.body.style.backgroundColor = '#122F5D';
      showAlert('Dark Mode has been enabled','success');
      document.title = "TextUtils - Dark Mode";

      
      // setInterval(()=>{
      //   document.title='TextUtils is amazing!!';
      // },2000);


      // setInterval(()=>{
      //   document.title='Install TextUtils now';
      // },1500);
    }
  }
  return (
    <Router>
      <Navbar
        title="TextUtils"
        aboutText="About"
        mode={mode}
        toggleMode={toggleMode}
      />
      <Alert alert={alert} />
      <div className="container my-3">
        <Routes>
          <Route path="/" element={<TextForm
              showAlert={showAlert}
              heading="Enter the text to analyze below"
              mode={mode}
              toggleMode={toggleMode}
            />}>            
          </Route>
          
          <Route path="/about" element={ <About mode={mode}/>}>           
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
