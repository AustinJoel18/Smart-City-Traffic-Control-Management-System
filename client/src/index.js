import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

import cors from "cors";
import express from "express";

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);




