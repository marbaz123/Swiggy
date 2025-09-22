import {imageGridCards } from "./Utils/FoodData" 
import FoodCard from "./FoodCard"


export default function FoodOption(){

    return (
        <div className="mt-28 w-[80%] container mx-auto">

            <h1 className="font-bold text-2xl">Order our best food options</h1>

            <div className="flex flex-wrap gap-8 pt-8">
                {
                    imageGridCards.map((foodData)=><FoodCard key={foodData?.id} foodData = {foodData}></FoodCard>)
                }

            </div>
            
        </div>
    )
}