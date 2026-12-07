import {createContext,useContext,useMemo,useState,type ReactNode} from "react";
import {BrowserRouter,Navigate,Route,Routes,useNavigate} from "react-router";
type User={id:number;name:string};type Auth={user:User|null;login:(name:string)=>Promise<void>;logout:()=>void};const AuthContext=createContext<Auth|null>(null);
function AuthProvider({children}:{children:ReactNode}){const[user,setUser]=useState<User|null>(null);const value=useMemo<Auth>(()=>({user,async login(name){const next={id:1,name};return Promise.resolve().then(()=>next).then(()=>undefined)},logout(){setUser(null)}}),[user]);return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>}
function useAuth(){const c=useContext(AuthContext);if(!c)throw new Error("AuthProvider missing");return c}
function Protected({children}:{children:ReactNode}){const{user}=useAuth();return user?children:<Navigate to="/login" replace/>}
function Login(){const[name,setName]=useState("Student");const{login}=useAuth();const nav=useNavigate();return <main className="app"><section className="card stack"><h1>Login</h1><input value={name} onChange={e=>setName(e.target.value)}/><button onClick={async()=>{await login(name);nav("/profile")}}>Login</button></section></main>}
function Profile(){const{user,logout}=useAuth();return <main className="app"><section className="card stack"><h1>Profile</h1><p>{"Привіт, "+(user?.name??"")}</p><button onClick={logout}>Logout</button></section></main>}
function Home(){return <main className="app"><section className="card"><h1>Home</h1></section></main>}
export default function App(){return <AuthProvider><BrowserRouter><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/profile" element={<Protected><Profile/></Protected>}/></Routes></BrowserRouter></AuthProvider>}
