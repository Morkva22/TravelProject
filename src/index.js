import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.js';
export { default as HotelHeader } from './screens/hotel/components/HotelHeader';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)
