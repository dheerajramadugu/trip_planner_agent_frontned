# AI Trip Planner Agent — Frontend

Frontend web interface for the **AI Trip Planner Agent**.

This React application allows users to generate travel plans using natural language prompts. The interface communicates with the FastAPI backend which orchestrates AI agents and travel APIs to generate structured trip itineraries.

---

## Live Deployment

Frontend Application

https://trip-planner-agent-frontned.vercel.app

---

## Features

Natural language trip planning
Responsive UI for mobile and desktop
Animated loading experience
Structured trip results dashboard
Travel cards for flights, hotels, and restaurants
Example prompt suggestions

---

## User Flow

User enters prompt

Example:

Plan a 3 day trip from Dallas to New York

Frontend sends request to backend

POST /plan-trip

Backend processes request using AI agent

Results returned and displayed in UI

Trip summary
Day-by-day itinerary
Flight options
Hotel suggestions
Restaurant recommendations

---

## Tech Stack

Framework
React

Build Tool
Vite

Styling
TailwindCSS

Routing
React Router

Deployment
Vercel

---

## Pages

Landing Page

Hero travel illustration
MakeTrip branding
Start Trip call-to-action

Planner Page

Prompt input field
Example prompts
Animated loader

Results Dashboard

Trip summary
Day-by-day itinerary
Flights
Hotels
Restaurants

---

## Mobile Responsive Design

The UI is fully responsive and adapts to:

Mobile devices
Tablets
Desktop screens

Tailwind breakpoints used:

sm
md
lg

Example layout:

grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3

---

## Environment Configuration

Create a .env file:

VITE_API_URL=https://trip-planner-agent-i18a.onrender.com

---

## Running Locally

Install dependencies

npm install

Start development server

npm run dev

App will run at

http://localhost:5173

---

## Project Structure

src
│
├── components
│   ├── Navbar.jsx
│   ├── TripResults.jsx
│   ├── Loader.jsx
│
├── pages
│   ├── Home.jsx
│   ├── Planner.jsx
│
├── App.jsx
└── main.jsx

---

## Future Improvements

Improve UI animations
Add tool execution visibility
Add shareable trip links
Improve itinerary visualization
Add map-based results

---

## Project Purpose

This project demonstrates a **modern AI-powered web interface** that interacts with an AI agent backend to generate travel itineraries from natural language prompts.

It showcases:

AI application UX design
Frontend integration with AI services
Responsive UI architecture
Real-time AI-generated content rendering
