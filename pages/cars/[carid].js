import { useRouter } from "next/router"
import carsData from "@/data/carsData";

function CarDetails() {
    const router = useRouter(); 
    const carid = router.query.carid; 
    const carDetail = carsData.find((car) => car.id == carid) ; 
    console.log(carDetail) ; 





  return (
    <div>CarDetails</div>
  )
}

export default CarDetails