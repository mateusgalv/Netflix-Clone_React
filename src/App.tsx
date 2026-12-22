import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './routes/Home'
import Movies from './routes/Movies'
import Header from './components/Header'
import Series from './routes/Series'

function App() {

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/series/:genre" element={ <Series /> } />
        <Route path="/movies/:genre" element={ <Movies /> } />
      </Routes>
    </div>
  )
}

export default App
