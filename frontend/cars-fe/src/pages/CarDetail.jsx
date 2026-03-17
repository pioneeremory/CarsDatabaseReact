// import { cars } from "../data/cars";
// import { useParams, Link } from "react-router-dom";

// function CarDetail() {

//   const { id } = useParams();
//   const car = cars.find((c) => c.id === Number(id));
//   return (
//     <div>
//         <br></br>
//       <h2>Car Inventory</h2>
//       <br/>

//         <div key={car.id} style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>
//           <h2>{car.make} {car.model}</h2>
//           <p>Year: {car.year}</p>
//           <p>Color: {car.color}</p>
//           <p>Horsepower: {car.horsepower}</p>
//           <p>Price: ${car.price}</p>
          
//         </div>
      
//     </div>
//   );
// }


// export default CarDetail;

import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { cars } from "../data/cars";

function CarDetail() {
  const { id } = useParams();
  const [carImage, setCarImage] = useState(null);
  const [loading, setLoading] = useState(true);

  const car = cars.find((c) => c.id === Number(id));

  useEffect(() => {
    if (car) {
      const fetchImage = async () => {
        setLoading(true);
        try {
          const query = `${car.make} ${car.model}`;
          
          // HARD-CODED URL:
          const response = await fetch(
            `https://api.unsplash.com/search/photos?query=${query}&client_id=Avk3dmiGrNGaKdzUR2_lwhHwaqOmxmkCNtlVf29H2v0&per_page=1`
          );
          
          const data = await response.json();
          
          if (data && data.results && data.results.length > 0) {
            setCarImage(data.results[0].urls.regular);
          } else {
            setCarImage(null);
          }
        } catch (error) {
          console.error("Error fetching image:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchImage();
    }
  }, [id, car]);

  if (!car) return <h2>Car not found!</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <Link to="/wines">← Back to Inventory</Link>
      <hr />
      
      <div style={{ display: "flex", gap: "40px", marginTop: "20px" }}>
        <div style={{ width: "400px", minHeight: "250px", backgroundColor: "#eee", borderRadius: "8px" }}>
          {loading ? (
            <p style={{ padding: "20px" }}>Searching for photo...</p>
          ) : carImage ? (
            <img 
              src={carImage} 
              alt={`${car.make} ${car.model}`} 
              style={{ width: "100%", borderRadius: "8px" }} 
            />
          ) : (
            <p style={{ padding: "20px" }}>No image found</p>
          )}
        </div>

        <div>
          <h1>{car.year} {car.make} {car.model}</h1>
          <h2 style={{ color: "green" }}>${car.price.toLocaleString()}</h2>
          <p><strong>Color:</strong> {car.color}</p>
          <p><strong>Horsepower:</strong> {car.horsepower}</p>
        </div>
      </div>
    </div>
  );
}

export default CarDetail;