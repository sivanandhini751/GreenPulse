# 🌱 GreenPulse – Carbon Score & Sustainability Recommendation System

GreenPulse is a full-stack web application designed to help **Micro, Small, and Medium Enterprises (MSMEs)** monitor their environmental impact. The system calculates carbon emissions based on operational data, generates a sustainability score, visualizes emission trends, and provides recommendations to reduce carbon footprint.

## 🎯 Problem Statement

Many MSMEs do not have simple and affordable tools to measure their carbon footprint and understand how they can improve their sustainability.

GreenPulse provides an easy-to-use platform to:

- Calculate carbon emissions
- Monitor environmental performance
- Track emission trends
- Generate sustainability scores
- Identify major sources of emissions
- Get actionable carbon reduction recommendations

## ✨ Features

### 🔐 User Authentication
- Company registration and login
- Secure authentication using JWT
- Role-based access control

### 🏢 Company Profile
- Manage company information
- Select industry type
- Store operational details

### 🌍 Carbon Emission Calculator
Calculate emissions based on:

- Electricity consumption
- Diesel/Petrol usage
- LPG/CNG consumption
- Water usage
- Waste generation
- Employee commuting
- Business travel
- Renewable energy usage

### 📊 Carbon Score
- Calculates total CO₂ emissions
- Generates a Carbon Score
- Provides sustainability grades
- Displays emission source breakdown

### 📈 Interactive Dashboard
- Monthly emission trends
- Carbon score tracking
- Emission source analysis
- Charts and visualizations
- Sustainability performance indicators

### 💡 Sustainability Recommendations
Provides recommendations based on company-specific operational data, such as:

- Reducing electricity consumption
- Increasing renewable energy usage
- Improving waste management
- Reducing fuel consumption
- Improving water efficiency

### 📄 Sustainability Reports
Generate downloadable reports containing:

- Company information
- Carbon emissions
- Carbon score
- Emission analysis
- Sustainability recommendations
- Performance trends

## 🚀 Future Enhancements

The project can be extended with:

- 🤖 AI-powered sustainability recommendations
- 🔮 Carbon emission prediction
- 🏭 Industry-specific carbon benchmarking
- 💰 Carbon reduction cost-savings calculator
- 🎯 Sustainability goal tracking
- 📱 Mobile application
- 🌐 Multi-branch company support
- 📡 IoT/smart-meter integration
- 💬 AI Sustainability Assistant
- 📊 ESG report generation

## 🛠️ Technology Stack

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Tailwind CSS
- Chart.js

### Backend
- Java
- Spring Boot
- Spring Security
- REST APIs
- JWT Authentication

### Database
- MySQL

### Tools
- Git
- GitHub
- Postman
- VS Code / IntelliJ IDEA

## 🏗️ System Architecture

```text
                    ┌──────────────────────┐
                    │     React Frontend   │
                    │   Dashboard & UI     │
                    └──────────┬───────────┘
                               │
                               │ REST API
                               ▼
                    ┌──────────────────────┐
                    │    Spring Boot API   │
                    │                      │
                    │ Authentication       │
                    │ Carbon Calculation   │
                    │ Recommendation Logic │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │       MySQL          │
                    │                      │
                    │ Users                │
                    │ Company Data         │
                    │ Carbon Data          │
                    │ Scores               │
                    └──────────────────────┘
