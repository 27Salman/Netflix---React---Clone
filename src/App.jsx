import React, { useEffect } from 'react'
import Home from './pages/Home/Home'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import MovieDetail from './pages/MovieDetail/MovieDetail'
import Watchlist from './pages/Watchlist/Watchlist'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { WatchlistProvider } from './context/WatchlistContext'

const App = () => {

  const navigate = useNavigate();

  useEffect(()=>{
    onAuthStateChanged(auth, async(user)=>{
      if(user){
        console.log("Logged In");
        navigate('/')
      }else{
        console.log("Logged Out");
        navigate('/login');
      }
    })
  },[])

  return (
    <WatchlistProvider>
      <div>
        <ToastContainer theme='dark'/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/player/:id' element={<Player/>}/>
          <Route path='/movie/:id' element={<MovieDetail/>}/>
          <Route path='/watchlist' element={<Watchlist/>}/>
        </Routes>
      </div>
    </WatchlistProvider>
  )
}

export default App
