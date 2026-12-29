import {useContext,useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import {AuthContext} from '../../context/AuthContext'
import Navbar,{Pen} from '../Navbar'

const stories=[
 ['city','Travel','Kyoto before the city wakes','The first sound on the hill was a broom. A shopkeeper was sweeping yesterday’s leaves into a low metal pan, stopping each time a bicycle came down the lane.','I had come early to photograph the empty street. Looking through the pictures on the train, I kept coming back to the one with the bicycle, the pan and the blur of a hand lifting in greeting.'],
 ['coffee','Lifestyle','The quiet ritual of morning coffee','My father measures coffee in the palm of his hand. When I asked him how much to use, he folded my fingers over the beans and shook his head. Too much.','We spent a week making coffee together. By Friday I could tell by the weight. Now, on mornings when I miss him, I leave the measuring spoon in the drawer.'],
 ['desert','Photography','Following the light across the dunes','At noon the sand looked flat enough to draw on. I put the camera away and waited in the narrow shade of the truck.','An hour before sunset a fine line appeared along the crest. Then a second, and a third. From the same spot I had stood in all afternoon, I could suddenly see the shape of the wind.'],
 ['forest','Nature','A familiar path in a new season','In winter I could see the river most of the way home. By May it had disappeared behind a wall of green.','I started counting the places where I could still hear it. There were four, including a bend where I had never thought to stop before.'],
 ['sea','Travel','A day without a destination','We bought tickets to the last stop on the bus line. The driver dropped us by a little path through the grass and pointed toward the water.','For the rest of the day we watched the tide erase our footprints. On the way back we finally learned the name of the beach, printed in small letters on the backs of our tickets.']
]
function Arrow({back=false}){
 return <svg width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" style={{transform:back?'rotate(180deg)':''}} aria-hidden><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
}
export default function LandingPage(){
 const auth=useContext(AuthContext)
 const [first,shift]=useState(0)
 const [selected,select]=useState(stories[0])
 const reader=useRef<HTMLDialogElement>(null)
 return <>
 <Navbar/>
 <main className="wrap">
  <section className="hero">
   <div>
    <h1>Write your<br/><em>story.</em></h1>
    <p>Share your thoughts, pair them with beautiful images, and discover stories from others.</p>
    <div className="buttons">
     <Link className="pill" to={auth?.user?'/publish':'/signup'}><Pen/>Start writing</Link>
     <a href="#stories">Explore stories <Arrow/></a>
    </div>
   </div>
   <div className="art">
    <figure className="print lake"><img src="/lake.jpg" alt="Mountain lake"/><span>Still waters</span></figure>
    <figure className="print coast"><img src="/coast.jpg" alt="Italian coast"/>Summer days ♡</figure>
    <svg className="plane" viewBox="0 0 170 110" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden>
     <path strokeDasharray="5 5" d="M2 89Q63 120 73 78C81 45 38 57 55 79Q83 103 126 38"/>
     <path strokeLinejoin="round" d="M93 26 164 4 139 64 124 39 93 26ZM124 39l40-35-46 31-3 22 12-13"/>
    </svg>
    <svg className="rays" viewBox="0 0 60 60" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" aria-hidden><path d="M6 47l26 4M15 16l25 21M48 4l5 23"/></svg>
   </div>
  </section>
  <section id="stories">
   <div className="sectionHead"><h2>Featured stories</h2>
    {[-1,1].map(n=><button key={n} className="round" aria-label={n<0?'Previous story':'Next story'} onClick={()=>shift((first+n+stories.length)%stories.length)}><Arrow back={n<0}/></button>)}
   </div>
   <div className="cards" aria-live="polite">
    {[0,1,2].map(i=>{
     const story=stories[(first+i)%stories.length]
     return <button key={story[0]} onClick={()=>{select(story);reader.current?.showModal()}}>
      <div><img src={'/'+story[0]+'.jpg'} alt=""/><span>{story[1]}</span></div>
      <h3>{story[2]}</h3>
     </button>
    })}
   </div>
  </section>
 </main>
 <dialog ref={reader} aria-label={selected[2]} onClick={e=>{if(e.target===reader.current)reader.current.close()}}>
  <article><button className="round" aria-label="Close story" onClick={()=>reader.current?.close()}>×</button>
   <img src={'/'+selected[0]+'.jpg'} alt=""/><h2>{selected[2]}</h2><p>{selected[3]}</p><p>{selected[4]}</p>
  </article>
 </dialog>
 </>
}
