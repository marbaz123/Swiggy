

export default function Footer(){
    return (
        <>
            <div className="border-1 border-gray-400 w-[90%] container mx-auto"></div>
            <div className="flex items-center justify-center gap-8 m-8">
                <div className="font-bold text-2xl">For better experience, download the Swiggy app now</div>
                <a target="_blank" href="https://apps.apple.com/in/app/swiggy-food-instamart-dineout/id989540920?referrer=utm_source%3Dswiggy%26utm_medium%3Dhomepage">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"></img>
                </a>
                <a target="_blank" href="https://play.google.com/store/apps/details?id=in.swiggy.android&referrer=utm_source%3Dswiggy%26utm_medium%3Dheader">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"></img>
                </a>
            </div>
        </>
    )
}