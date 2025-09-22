

export default function CityCard({city}){
    return (
        <>
            <div className="border-2 w-55 border-gray-400 text-center  px-5 py-5 rounded-2xl text-gray-700 font-bold">Order Grocery delivery in {city.name}</div>
        </>
    )
}