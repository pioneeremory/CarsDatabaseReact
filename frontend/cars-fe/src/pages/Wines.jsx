import ListWines from './ListWines';
import CarList from '../components/CarList'

export default function Wines({userToken}) {

  return (
    <>
      <h1>Cars Page</h1>
      {/* <CarList></CarList> */}
      {
        userToken ? 
          <CarList userToken={userToken}/> :
          // <ListWines  userToken={userToken}/> :
          <h2>You must be logged in to see the cars</h2>
      }
    </>
  )
}