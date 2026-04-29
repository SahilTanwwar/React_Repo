import React from 'react';
import ReactDOM from 'react-dom/client';
import HeaderLayout  from './components/Header';
import RestaurentCard  from './components/Restaurantcard';
import BodyLayout  from './components/Body';
 


const AppLayout =()=>{

    return(
        <div className='app'>
            <HeaderLayout/>
            <BodyLayout/>
        </div>
    );
};



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout/>);







