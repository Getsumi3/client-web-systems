import {createContext,useContext,useMemo,useState,type ReactNode} from "react";
type Theme="light"|"dark";type ThemeContextValue={theme:Theme;toggleTheme:()=>void};const ThemeContext=createContext<ThemeContextValue|null>(null);
function ThemeProvider({children}:{children:ReactNode}){const[theme,setTheme]=useState<Theme>(()=>(localStorage.getItem("theme") as Theme)||"light");const value=useMemo(()=>({theme} as ThemeContextValue),[theme]);return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>}
function useTheme(){const c=useContext(ThemeContext);if(!c)throw new Error("ThemeProvider missing");return c}
function Page(){const{theme,toggleTheme}=useTheme();return <main className="app"><section className="card stack" style={{background:theme==="dark"?"#111827":"#fff",color:theme==="dark"?"#fff":"#172033"}}><h1>Theme Context</h1><p>{"Current theme: "+theme}</p><button onClick={toggleTheme}>Перемкнути</button></section></main>}
export default function App(){return <ThemeProvider><Page/></ThemeProvider>}
