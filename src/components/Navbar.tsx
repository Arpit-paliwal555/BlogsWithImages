import {useState,useContext} from 'react'
import {NavLink} from 'react-router-dom'
import {AuthContext} from '../context/AuthContext'
import {useTheme} from '../context/ThemeContext'
import {api} from '../services/api'

export function Pen(){
 return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden><path d="M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM15 5l4 4M4 16l4 4"/></svg>
}
export default function Navbar(){
 const auth=useContext(AuthContext)
 const {theme,toggleTheme}=useTheme()
 const [open,setOpen]=useState(false)
 const [status,setStatus]=useState('')
 async function logout(){
   setStatus('Signing out…')
   try{
    await api.post('/api/users/logout',{}, {withCredentials:true})
    auth?.setUser(null)
    window.location.assign('/login')
   }catch{setStatus('Retry sign out')}
 }
 return <header className="mast" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
  <nav className="wrap">
   <NavLink className="brand" to="/" onClick={()=>setOpen(false)}>
    <svg viewBox="0 0 40 40" width="38" fill="none" aria-hidden><rect width="40" height="40" rx="11" fill="#cf502e"/><circle cx="26" cy="12" r="3.3" fill="white"/><path d="M6 28 16 15l7 10 4-5 7 8" stroke="white" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"/></svg>
    Blog &amp; Images
   </NavLink>
   <div className={'links '+(open?'shown':'')} onClick={()=>setOpen(false)}>
    <NavLink to="/">Home</NavLink><NavLink to="/home">Explore</NavLink><NavLink to="/my-blogs">My Blogs</NavLink>
    {auth?.user?<button disabled={status==='Signing out…'} onClick={logout}>{status||'Sign out'}</button>:<NavLink className="mobile" to="/login">Sign in</NavLink>}
   </div>
   <div className="actions">
    <button className="round" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'} onClick={toggleTheme}>
     <svg width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">{theme==='light'?<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/>:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/></>}</svg>
    </button>
    {!auth?.user&&<NavLink className="desktop" to="/login">Sign in</NavLink>}
    <NavLink className="pill" to={auth?.user?'/publish':'/signup'} onClick={()=>setOpen(false)}>{auth?.user?'Write':'Get started'}</NavLink>
    <button className="mobile round" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button>
   </div>
  </nav>
 </header>
}
