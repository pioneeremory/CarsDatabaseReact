import { cars } from "../data/cars";
import { useParams, Link } from "react-router-dom";

function CarDetail() {

  const { id } = useParams();
  const car = cars.find((c) => c.id === Number(id));
  return (
    <div>
        <br></br>
      <h2>Car Inventory</h2>
      <br/>

        <div key={car.id} style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>
          <h2>{car.make} {car.model}</h2>
          <p>Year: {car.year}</p>
          <p>Color: {car.color}</p>
          <p>Horsepower: {car.horsepower}</p>
          <p>Price: ${car.price}</p>
        </div>
      
    </div>
  );
}

export default CarDetail;