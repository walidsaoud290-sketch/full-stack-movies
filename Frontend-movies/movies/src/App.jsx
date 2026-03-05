import { BrowserRouter, Routes, Route } from "react-router-dom";
import FirstPage from "./Pages/FirstPage/FirstPage";
import SignUp from "./Formulaires/SignUpFolder/SignUp";
import LogIn from "./Formulaires/LogInFolder/LogIn";
import Forget from "./Formulaires/ForgetPasswordFolder/Forget";
import { createContext, useState } from "react";
import MainMovies from "./MainMoviesFolder/MainMovies";
import Home from "./Pages/HomePage/Home";
import NotFound from "./Pages/PageNotFoundFolder/NotFound";
import Logout from "./Pages/ProfilesPages/LogoutFolder/Logout";
import Favorites from "./Pages/FavoriteFolder/Favorites";
import Dashbord from "./Pages/ProfilesPages/DashbordFolder/Dashbord";
import MoviesPage from "./Components/MoviesPageFolder/MoviesPage";
import WatchPage from "./Pages/WatchPageFolder/WatchPage";

export const context = createContext();
function App() {
  const [errors,setErrors] = useState({});
  const [token,setToken] = useState(localStorage.getItem('token'));
  
  return (
    <BrowserRouter>
      <context.Provider value={{errors,setErrors,token,setToken}}>
        <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/SignUp" element={<SignUp />}/>
        <Route path="/Forget" element={<Forget />} />
        {token ? <Route path="/movies" element={<MainMovies />}>
          <Route path="/movies/home" index element={<Home />}/>
          <Route path="/movies/page/:page" element={<MoviesPage />}/>
          <Route path="/movies/movie/:id" element={<WatchPage />} />
          <Route path="/movies/logout" element={<Logout />} />
          <Route path="/movies/Favorites" element={<Favorites />}/>
          <Route path="/movies/Dashboard" element={<Dashbord />} />
          <Route path="*" element={<NotFound />}/>
        </Route>:null}
      </Routes>
      </context.Provider>
      
    </BrowserRouter>
  );
}

export default App;