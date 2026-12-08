import { Route, Routes } from 'react-router-dom'
import './App.css'
import Welcome from './pages/Welcome/Welcome'
import CreateAccount from './pages/UserAuth/CreateAccount'
import Home from './pages/Home/Home'
import SignIn from './pages/UserAuth/SignIn'
import FavoriteTeam from './pages/FavoriteTeam/FavoriteTeam'
import Layout from './components/Layout/Layout'
import Game from './pages/Game/Game'
import PlayerGame from './pages/Player/PlayerGame'
import GameContent from './pages/Game/GameContent'
import PlayerProfile from './pages/Player/PlayerProfile'



function App() {

  return (
    <Routes>
      {/* <Route path="/" element={<Welcome />}/>

      <Route path="/create-account" element={<CreateAccount />}/>

      <Route path="/sign-in" element={<SignIn />}/>

      <Route path="/home" element={<Home />}/>

      <Route path="favorite-team" element={<FavoriteTeam />}/> */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />}/>

        {/* <Route path="/game/:matchup/:gameStatus" element={<Game />} />

        <Route path="/player/:playerId/:name/:gameId" element={<PlayerGame />}/> */}
        <Route path="/players/:playerId" element={<PlayerProfile />} />

        <Route path="/game/:matchup/:status" element={<Game />}>
          <Route index element={<GameContent />} />
          <Route path="player/:playerId" element={<PlayerGame />} />
        </Route>
      </Route>

      <Route path="favorite-team" element={<FavoriteTeam />}/> 
    </Routes>
  )
}

export default App