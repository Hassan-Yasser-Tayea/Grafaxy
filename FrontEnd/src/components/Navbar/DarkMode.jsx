import React from 'react'
import lightButton from '../../assets/website/light-mode-button.png'
import darkButton from '../../assets/website/dark-mode-button.png'
const DarkMode = () => {
const [theme, setTheme] = React.useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : "light");
const Element = document.documentElement;
React.useEffect(() => 
  {
    localStorage.setItem("theme",theme);

    if(theme === "dark")
    {
      Element.classList.add("dark");
      Element.classList.add("dark");
    }else
    {
      Element.classList.remove("dark");
      Element.classList.remove("light");
    }
    

  }
)
  return (
    <div className='relative'>
      <img
        onClick={
                  () => setTheme(theme === "dark" ? "light" : "dark")   
                }
        src={lightButton}
        alt=""
        className={`w-12 cursor-pointer absolute right-0 z-10 ${
          theme === "dark" ? "opacity-0" : "opacity-100"
        } transition-all duration-300`}
      />

      <img
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        src={darkButton}
        alt=""
        className={`w-12 cursor-pointer`}
      />


    </div>
  )
}

export default DarkMode











