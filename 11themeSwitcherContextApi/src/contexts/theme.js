import { createContext, useContext } from 'react';

const themeContext = createContext({
    themeMode: "light",
    lightTheme: ()=>{},
    darkTheme: ()=>{}
})

const ThemeProvider  = themeContext.Provider

const useTheme = ()=>{
    return useContext(themeContext)
}

export {ThemeProvider, useTheme }