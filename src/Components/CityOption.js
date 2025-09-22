import CityCard from "./CityCard"
import CityCard2 from "./CityCard2"
import {citiesInfo} from "./Utils/Cities"

export default function CityOption(){
    return (
        <>
            <div>
                <h1 className="w-[70%] container mx-auto font-bold text-2xl mb-5 pl-10">Cities with food delivery</h1>
                <div className="flex flex-wrap w-[70%] container mx-auto gap-5 items-center pl-10">
                
                    {
                    citiesInfo.map((city,index)=><CityCard key={index} city = {city}></CityCard>)
                    }
                </div>
            </div>
            <div className="my-20">
                <h1 className="w-[70%] container mx-auto font-bold text-2xl mb-5 pl-10">Cities with grocery delivery</h1>
                <div className="flex flex-wrap w-[70%] container mx-auto gap-5 items-center pl-10">
                
                    {
                    citiesInfo.map((city,index)=><CityCard2 key={index} city = {city}></CityCard2>)
                    }
                </div>
            </div>
        </>
    )
}