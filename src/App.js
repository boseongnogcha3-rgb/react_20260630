
import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Homeview from './views/Homeview';
import Sub1 from './views/Sub1';

// react-rount-dom을 시작할 때 설치해야 사용가능합니다.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homeview />}/>
        <Route path='/sub1' element={<Sub1 />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
