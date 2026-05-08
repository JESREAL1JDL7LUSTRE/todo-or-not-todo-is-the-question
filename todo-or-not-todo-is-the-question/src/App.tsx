
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './page/Home'
import TodoDetailPage from './page/TodoDetailPage'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todos/:id" element={<TodoDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
