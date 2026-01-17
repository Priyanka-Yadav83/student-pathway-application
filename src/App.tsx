
import { SubjectDetail } from './pages/SubjectDetail';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Layout from "./pages/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="subject/:name" element={<SubjectDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
