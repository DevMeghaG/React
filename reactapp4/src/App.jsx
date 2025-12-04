
import { useEffect,useState } from 'react'
 import './App.css'
import Singleuserdata from './Components/Singleuserdata/Singleuserdata';
  function App  ()  {
    const [allData,setAllData]=useState([]);

    useEffect(() => {
      fetch('https://jsonplaceholder.typicode.com/users')
      .then(res =>res.json())
       .then(data =>setAllData(data))

    },[])
   return (
     <div className='user-container'>
      <h1>Data:{allData.length}</h1>
      {
        allData.map(singleData =><Singleuserdata 
          key={singleData.id}
       singleData = {singleData}
        ></Singleuserdata>
          
        )
      }
     </div>
   )
 }
 
export default App