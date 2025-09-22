import {dineoutRestaurants} from "./Utils/DineData"
import DineCard from "./DineCard"


export default function DineOption(){

    return (
        <>
        <div className="my-28 w-[80%] container mx-auto">

            <h1 className="font-bold text-2xl" >Discover best restaurants on Dineout</h1>

            <div className="flex flex-nowrap overflow-x-auto gap-3 pt-8">
                {
                    dineoutRestaurants.map((RestData)=><DineCard key={RestData?.info?.id} RestData = {RestData}></DineCard>)
                }
            </div>
            
        </div>
        <img className="mb-25" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png"></img>
        </>
    )
}