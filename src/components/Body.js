import Datalist from "../utils/Datalist";
import RestaurentCard from "./Restaurantcard";
import Shimmer from "./Shimmer";
import { useState } from "react";   
import { useEffect } from "react";


const BodyLayout = ()=>{

    // State to store all restaurants from API
    const [Listofrestaurent, setListofrestaurent] = useState([]);

    
    
    // State for search input
    const [searchInput, setSearchInput] = useState("");
    
    // State to track loading
    const [isLoading, setIsLoading] = useState(true);

    // Fetch data when component loads
    useEffect(() => {
        FetchData();
    }, []);

    // Function to fetch data from Swiggy Live API
    const FetchData = async () => {
        try {
            setIsLoading(true);
            console.log("Loading restaurant data from Swiggy...");
            
            // Call Swiggy API directly (CORS extension enabled in browser)
            const url = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=27.4808134&lng=77.6740313&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
            
            const response = await fetch(url, {
                headers: {
                    "User-Agent": "Mozilla/5.0"
                }
            });
            
            const JSON = await response.json();
            console.log("API Response:", JSON);
            
            // Extract restaurants from the API response
            const restaurants = JSON?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
            
            
            if (restaurants.length > 0) {
                // Map API data to our component format
                const formattedRestaurants = restaurants.map(item => ({
                    resName: item?.info?.name,
                    FoodItem: item?.info?.cuisines?.join(", ") || "Food",
                    Rating: item?.info?.avgRating || 0,
                    RatingDisplay: `${item?.info?.avgRating || 0} ⭐`,
                    Cuisine: item?.info?.cuisines?.join(", ") || "Various",
                    img: item?.info?.cloudinaryImageId ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${item?.info?.cloudinaryImageId}` : "",
                }));
                
                setListofrestaurent(formattedRestaurants);
            } else {
                console.log("No restaurants found, using dummy data");
                setListofrestaurent(Datalist);
            }
            setIsLoading(false);
            
        } catch (error) {
            console.error("Error fetching from Swiggy:", error);
            // Fallback to dummy data on error
            setListofrestaurent(Datalist);
            setIsLoading(false);
        }
    };

    // Filter restaurants based on search input
    // Checks if restaurant name includes the search word
    const filteredRestaurants = Listofrestaurent.filter((res) => {
        const resName = res?.card?.card?.info?.name || res?.resName || "";
        return resName.toLowerCase().includes(searchInput.toLowerCase());
    });

    return (
        <div className='body'>
            {/* Search Box */}
            <div className='filter'>
                <input 
                    type='text'
                    className='search-input'
                    placeholder='Search restaurants...'
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    style={{
                        padding: "10px 15px",
                        margin: "10px",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                        width: "300px",
                        fontSize: "16px"
                    }}
                />
                
                {/* Top Rated Filter Button */}
                <button 
                    className="filter_btn"  
                    onClick={() => {
                        // Filter restaurants with rating > 4
                        let topRated = filteredRestaurants.filter((res) => {
                            const rating = res?.card?.card?.info?.avgRating || res?.Rating || 0;
                            return parseFloat(rating) > 4;
                        });
                        setListofrestaurent(topRated);
                    }}
                >
                    Top Rated Restaurants
                </button>
            </div>

            {/* Show Shimmer UI while loading, else show restaurants */}
            {isLoading ? (
                <Shimmer />
            ) : (
                <div className='restaurent-container'>
                    {filteredRestaurants.length > 0 ? (
                        filteredRestaurants.map((res) => (
                            <RestaurentCard 
                                key={res?.card?.card?.info?.id || res?.id || res?.resName} 
                                Dataset={res} 
                            />
                        ))
                    ) : (
                        <h2>No restaurants found!</h2>
                    )}
                </div>
            )}
        </div>
    );
};

export default BodyLayout;