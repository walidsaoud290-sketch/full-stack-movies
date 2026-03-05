import React from 'react'
import CardNav from './CardNav'
import logo from '../../../public/vite.svg'
import './CardNav.css'
const NavBar = () => {
   const items = [
    {
      label: "Movies",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Now Playing", ariaLabel: "Browse movies currently in theaters" },
        { label: "Coming Soon", ariaLabel: "View upcoming movie releases" },
        { label: "Top Rated", ariaLabel: "See highest rated movies" }
      ]
    },
    {
      label: "My Profile", 
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Dashboard", ariaLabel: "Go to your profile dashboard" },
        { label: "Edit Profile", ariaLabel: "Edit your profile information" },
        { label: "Account Settings", ariaLabel: "Manage your account settings" },
        { label: "Watch users", ariaLabel: "View your movie watch history" },
        { label: "logout", ariaLabel: "Manage your subscription plan" }
      ]
    },
    {
      label: "My Favorites",
      bgColor: "#271E37", 
      textColor: "#fff",
      links: [
        { label: "Favorites", ariaLabel: "View your favorite movies collection" },
        { label: "Watchlist", ariaLabel: "See movies you want to watch later" },
        { label: "Rated Movies", ariaLabel: "Browse movies you have rated" },
        { label: "Custom Lists", ariaLabel: "Access your custom movie lists" },
        { label: "Recommendations", ariaLabel: "Get personalized movie suggestions" }
      ]
    }
  ];

  return (
    <>
    <div className='header'>
        <CardNav
      logo={logo}
      logoAlt="Company Logo"
      items={items}
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
  theme="light"
/>
    </div>
    
    </>
    
  );
}

export default NavBar