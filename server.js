// const express = require('express');
// const cors = require('cors');
// const axios = require('axios');

// const app = express();
// const PORT = 3001;

// // Enable CORS for all routes
// app.use(cors());

// // Proxy endpoint for Swiggy API
// app.get('/api/restaurants', async (req, res) => {
//     try {
//         const { lat, lng } = req.query;
//         console.log(`📍 Fetching restaurants for lat=${lat}, lng=${lng}`);
        
//         const url = `https://www.swiggy.com/dapi/restaurants/list/v5?lat=${lat}&lng=${lng}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`;
        
//         const response = await axios.get(url, {
//             headers: {
//                 "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
//                 "Accept": "application/json",
//                 "Cookie": "GUEST_LANGUAGE=en; GUEST_CITY=;",
//                 "Referer": "https://www.swiggy.com/",
//                 "Accept-Language": "en-US,en;q=0.9"
//             }
//         });
        
//         console.log(`✅ Response status: ${response.status}`);
//         const data = response.data;
//         console.log('✅ Data received:', data ? 'Yes' : 'No');
//         res.json(data);
        
//     } catch (error) {
//         console.error('❌ Error fetching from Swiggy:', error.message);
//         res.status(500).json({ error: error.message });
//     }
// });

// app.listen(PORT, () => {
//     console.log(`🚀 Backend proxy server running on http://localhost:${PORT}`);
// });
