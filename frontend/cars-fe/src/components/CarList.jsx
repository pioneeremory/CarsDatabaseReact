import { cars } from "../data/cars";
import { Link } from "react-router-dom";

function CarList() {
  return (
    <div>
      <h2>Car Inventory</h2>
      <br/>

      {cars.map((car) => (
        <Link to={`/car/${car.id}`} key={car.id} style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>
          <h2>{car.make} {car.model}</h2>
          <p>Year: {car.year}</p>
          <p>Color: {car.color}</p>
          <p>Horsepower: {car.horsepower}</p>
          <p>Price: ${car.price}</p>
        </Link>
      ))}
      
    </div>
  );
}

export default CarList;