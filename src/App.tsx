import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './routes/Home'
import Movies from './routes/Movies'
import Header from './components/Header'

function App() {

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/movies" element={ <Movies /> } />
      </Routes>
    </div>
  )
}

export default App
