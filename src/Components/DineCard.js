

export default function DineCard({RestData}){
    return (
        <div className="max-w-sm flex-none">
            <a target="_blank" href={RestData?.cta?.link}>
            <div className="max-w-sm flex-none relative">
                <img className="w-80 h-45 object-cover rounded-t-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+RestData?.info?.mediaFiles[0]?.url}></img>
                <p className="absolute bottom-3 left-4 font-bold text-white text-xl z-10">{RestData?.info?.name}</p>
                <p className="absolute bottom-3 right-4 font-bold text-white text-xl z-10">{RestData?.info?.rating?.value}</p>
                <div className="absolute bg-gradient-to-t from-black h-13 bottom-0 left-0 right-0 to-transparent"></div>
            </div>
            <div className="border-gray-400 border-1 rounded-b-2xl py-3">
                <div className="flex text-[14px] text-gray-600 items-center justify-between ml-3 mr-3">
                    <div>{RestData?.info?.cuisines[0]+":"+RestData?.info?.cuisines[1]}</div>
                    <div>{RestData?.info?.costForTwo}</div>
                </div>
                <div className="flex text-[14px] text-gray-600 items-center justify-between ml-3 mr-3">
                    <div>{RestData?.info?.locality+", "+RestData?.info?.locationInfo?.city?.name}</div>
                    <div>{RestData?.info?.locationInfo?.distanceString}</div>
                </div>
                <div className="text-[14px] px-2 mt-2">
                    <h1 className="bg-gray-200 inline-block px-2 rounded-2xl text-gray-700">Table Booking</h1>
                </div>
                <div className="flex text-[13px] font-bold text-white bg-[#1BA672] py-1 px-3 my-3 rounded-[6px] items-center justify-between ml-3 mr-3">
                    <div>{RestData?.info?.offerInfoV2?.otherOffers?.offers[0]?.header+" on pre-booking"}</div>
                    <div>+ 2 more</div>
                </div>
                <div className="flex text-[13px] font-bold bg-[#C8F9E5] py-1 px-3 my-3 rounded-[6px] items-center justify-between ml-3 mr-3">
                    <div className="text-green-600">Up to 10% off with bank offers</div>
                </div>
                <div></div>
                <div></div>
            </div>
            </a>
        </div>
    )
}