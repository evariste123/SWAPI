
import { useState,useEffect } from 'react'
import axios from 'axios'
import './App.css'
function App() {
  const[films,setFimls]=useState([]);
  const[Loading,setLoading]=useState(true)
  const[error,setError]=useState(null)
  useEffect(()=>{
    axios.get('https://swapi.info/api/films')
    .then(response=>{
      setFimls(response.data)
      console.log("response",response.data)
      setLoading(false)
    })
    .catch(error=>{
      setError(error)
      setLoading(false)
    })
  },[]);
return(
<>
    <h1>star war films website</h1>
    <div>
      {Loading ? (
        <h1>Loading</h1>
      ):error ?(
        <h1>Error:{error.message}</h1>
      ):(
        <ul>
          {films.map(film=>(
            <li key={film.episode_id}>{film.title}{film.episode_id}</li>
          ))}
        </ul>
      )}
    </div>
    
</>
)
}
export default App
