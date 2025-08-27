import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Provider } from 'react-redux';
import { store } from './store/store.js';
import { hydrateCart } from './store/redux/cartSlice';
import './index.css';

const container = document.getElementById("root");
const root = createRoot(container);

// URL param'dan cart'ı al ve hydrate et
try {
    const params = new URLSearchParams(window.location.search);
    const cartParam = params.get('cart');
    if (cartParam) {
        const data = JSON.parse(decodeURIComponent(cartParam));
        store.dispatch(hydrateCart(data));
    }
} catch (e) {
    console.warn('Cart hydrate skipped:', e);
}
root.render(
    <React.StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    </React.StrictMode>
);


