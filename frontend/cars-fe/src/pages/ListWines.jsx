import { useState, useEffect } from 'react';
import { getWines } from '../api/authApi';
import Wine from '../components/Wine';

export default function ListWines({userToken}) {

  const [wines, setWines] = useState([])

  const createWinesList = () => {
    return wines.map( (w,i) => <Wine key={i} wine={w}/>)
  }

  useEffect( () => {
    async function performGetWines() {
      const wines = await getWines(userToken)
      setWines(wines)
    }
    if(userToken) {
      performGetWines()
    }
  }, [userToken])

  return (
    createWinesList()
  )
}