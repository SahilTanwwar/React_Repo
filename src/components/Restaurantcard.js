const RestaurentCard = (props) => {
    const { Dataset } = props;
    
    // Extract data - handle both API and dummy data structure
    // Dummy data: {resName, FoodItem, Rating, RatingDisplay, Cuisine, img}
    const restaurantName = Dataset?.resName || Dataset?.card?.card?.info?.name || "Restaurant";
    const rating = Dataset?.Rating || Dataset?.card?.card?.info?.avgRating || "N/A";
    const cuisines = Dataset?.Cuisine || Dataset?.card?.card?.info?.cuisines || "Food";
    const cloudinaryImageId = Dataset?.card?.card?.info?.cloudinaryImageId;
    
    // Build image URL - prioritize the img property from formatted data
    let imageUrl = Dataset?.img || 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?cs=srgb&dl=food-dinner-lunch-461198.jpg&fm=jpg';
    
    if (cloudinaryImageId && !Dataset?.img) {
        imageUrl = `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${cloudinaryImageId}`;
    }
    
    return (
        <div className='restaurent-card' style={{ backgroundColor: "#f0f0f0", borderRadius: "8px", padding: "10px" }}>
            <img
                className='res-logo'
                alt={restaurantName}
                src={imageUrl}
                style={{ width: "100%", height: "150px", borderRadius: "8px", objectFit: "cover" }}
                onError={(e) => {
                    e.target.src = 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?cs=srgb&dl=food-dinner-lunch-461198.jpg&fm=jpg';
                }}
            />
            <h3 style={{ marginTop: "10px", marginBottom: "5px", color: "black" }}>{restaurantName}</h3>
            <h3 style={{ margin: "5px 0", color: "#666", fontSize: "14px" }}>
                {rating} ⭐
            </h3>
            <h3 style={{ margin: "5px 0", color: "#888", fontSize: "13px" }}>
                {typeof cuisines === 'string' ? cuisines : cuisines?.join(", ")}
            </h3>
        </div>
    );
};

export default RestaurentCard;