# Room Rental Form System

This project is a web-based room rental data collection system built using HTML, CSS, JavaScript, and Firebase. It allows users to submit detailed information about rental rooms, which is then stored in a cloud database for further use such as analysis or price prediction.

## Description

The application provides a structured form where users can enter personal details and room-related information. The data is validated on the client side and then stored in Firebase Firestore in real time.

This project is designed as part of a larger system for smart room rental management and price prediction.

## Features

- Clean and structured user interface
- Form validation for required fields
- Collection of detailed room attributes
- Real-time data storage using Firebase Firestore
- Automatic session ID generation for each submission
- Redirect to confirmation page after successful submission

## Technologies Used

- HTML for structure
- CSS for styling
- JavaScript for logic and interactivity
- Firebase Firestore for database storage

## Data Collected

The form collects the following information:

- Full Name
- Gmail address
- Distance from location (in meters)
- Internet bandwidth (Mbps)
- Water availability
- Number of windows
- Sunlight availability
- Room size
- Attached bathroom availability
- Monthly room price

Each submission is stored with a unique session ID and timestamp.

## How It Works

1. User fills out the form in the browser
2. JavaScript captures and validates the input
3. A unique session ID is generated
4. Data is sent to Firebase Firestore
5. User is redirected to a thank you page after submission

## Setup Instructions

1. Clone the repository
2. Open the project folder
3. Ensure internet connection for Firebase
4. Open the HTML file in a browser

No backend server is required as Firebase handles data storage.

## Project Purpose

This system is designed to:

1. Collect structured rental data
2. Support future machine learning models for price prediction
3. Provide a simple interface for users to input room details

