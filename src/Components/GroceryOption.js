import { GrocerGridCard } from "./Utils/Grocery";
import GroceryCard from "./GroceryCard";


export default function GroceryOption(){
    return (
        <div className="mt-28 w-[80%] container mx-auto">
            <h1 className="font-bold text-2xl">Shop groceries on Instamart</h1>
        
            <div className="flex flex-nowrap overflow-x-auto gap-8 pt-8">
                {
                    GrocerGridCard.map((foodData)=><GroceryCard key={foodData.id} foodData = {foodData}></GroceryCard>)
                }
        
            </div>
        </div>
    )
}