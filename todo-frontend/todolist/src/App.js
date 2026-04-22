// import logo from './logo.svg';
import './App.css';
import Todoapp from './Todoapp';
import Listingitems from './Listingitems';
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="container">
      <BrowserRouter>
        <Routes>
          <Route path="" element={<Todoapp />} />
          <Route path="/next" element={<Listingitems />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
