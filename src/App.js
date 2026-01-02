import './App.css';
import { Route,Routes } from 'react-router-dom';
import Kalitim from './pages/Kalitim';
import KanGrubu from './pages/KanGrubu';
import Header from "./components/Header";

function App() {
  return (
    <div className="App">
      <Header/>
      <Routes >
        <Route path='/' element={<KanGrubu/>}/>
        <Route path='/kalitsal-hastalik' element={<Kalitim/>}/>
      </Routes>
    </div>
  );
}

export default App;
