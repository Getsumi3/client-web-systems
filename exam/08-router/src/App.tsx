import {BrowserRouter,Link,Route,Routes,useParams} from "react-router";
type User={id:number;name:string;role:string};const users:User[]=[{id:1,name:"Olena",role:"Designer"},{id:2,name:"Andrii",role:"Developer"},{id:3,name:"Marta",role:"Manager"}];
function Home(){return <section className="card"><h1>Mini Router App</h1><p>Оберіть користувача.</p></section>}
function Users(){return <section className="card stack"><h1>Users</h1>{users.map(u=><Link key={u.id} to={"/users/"+u.id}>{u.name+" — "+u.role}</Link>)}</section>}
function UserDetails(){const{id}=useParams();const u=users.find(x=>x.id===Number(id));return u?<section className="card stack"><h1>{u.name}</h1><p>{u.role}</p><Link to="/users">Назад</Link></section>:<section className="card"><h1>404</h1></section>}
function Layout(){return <main className="app stack"><nav className="row"><Link to="/">Головна</Link><Link to="/users">Користувачі</Link></nav><Routes><Route path="/" element={<Home/>}/><Route path="/users" element={<Users/>}/><Route path="/user/:id" element={<UserDetails/>}/></Routes></main>}
export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
