// Shimmer UI Component - Shows loading animation
const Shimmer = () => {
    return (
        <div className='restaurent-container'>
            {/* Create 8 fake cards while loading */}
            {[...Array(8)].map((_, index) => (
                <div key={index} className='shimmer-card' style={{ backgroundColor: "#f0f0f0", borderRadius: "8px", margin: "10px", padding: "15px" }}>
                    {/* Fake Image */}
                    <div style={{ 
                        width: "100%", 
                        height: "150px", 
                        backgroundColor: "#e0e0e0", 
                        borderRadius: "8px",
                        marginBottom: "10px",
                        animation: "shimmer 1.5s infinite"
                    }}></div>
                    
                    {/* Fake Restaurant Name */}
                    <div style={{ 
                        width: "80%", 
                        height: "15px", 
                        backgroundColor: "#e0e0e0", 
                        borderRadius: "4px",
                        marginBottom: "8px",
                        animation: "shimmer 1.5s infinite"
                    }}></div>
                    
                    {/* Fake Food Item */}
                    <div style={{ 
                        width: "70%", 
                        height: "12px", 
                        backgroundColor: "#e0e0e0", 
                        borderRadius: "4px",
                        marginBottom: "8px",
                        animation: "shimmer 1.5s infinite"
                    }}></div>
                    
                    {/* Fake Rating */}
                    <div style={{ 
                        width: "60%", 
                        height: "12px", 
                        backgroundColor: "#e0e0e0", 
                        borderRadius: "4px",
                        animation: "shimmer 1.5s infinite"
                    }}></div>
                </div>
            ))}
        </div>
    );
};

export default Shimmer;
