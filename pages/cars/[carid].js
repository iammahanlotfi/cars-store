import { useRouter } from "next/router"
import carsData from "@/data/carsData";
import CarsDetails from "@/components/templates/CarsDetails";

function CarDetails() {
    const router = useRouter(); 
    const carid = router.query.carid; 
    const carDetail = carsData.find((car) => car.id == carid) ; 
    
  return (
    <CarsDetails data = {carDetail} />
  )
}

export default CarDetails