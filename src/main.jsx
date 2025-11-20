// src/index.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './assets/css/font-awesome.min.css';
import './assets/css/all.min.css';
import './assets/css/style.css';
import './assets/css/responsive.css';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux'; // Add this
import  store  from "./Redux-store/Store.js";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}> {/* Store ko Provider ke through pass karo */}
      <Router>
        <App/>
      </Router>
    </Provider>
  </React.StrictMode>
);