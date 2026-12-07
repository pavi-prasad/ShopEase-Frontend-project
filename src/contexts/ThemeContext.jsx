
import { createContext } from 'react'
import { useState } from 'react'

const ThemeContext = createContext()

export const ThemeProvider =({children}) =>{
    const [darkmode, setDarkmode] = useState(false)
      const changeTheme = () =>{
        setDarkmode(!darkmode)
      
      }
      return <ThemeContext.Provider value={{darkmode,changeTheme}}> 
        {children}
      </ThemeContext.Provider>
}
      
  


export default ThemeContext
