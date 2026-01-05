# Audora - AI Lecture Generator

This project is a full-stack web application that generates audio lectures from text topics using AI. It consists of a Next.js frontend/backend and a Python FastAPI microservice for Text-to-Speech (TTS) generation.

## 🐳 Quick Start with Docker

You can run the entire application locally using Docker. This will set up the web app, the TTS service, and a MongoDB database.

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
- A **Google Gemini API Key** (Get one [here](https://aistudio.google.com/app/apikey)).

### Steps

1.  **Clone or Download** this repository.

2.  **Run the application**:

    ```bash
    docker-compose up --build
    ```

3.  **Access the App**:
    - Open your browser to [http://localhost:3000](http://localhost:3000).
    - Sign up (Email/Password works out of the box).
    - **First Time Setup**: You will be prompted to enter your **Google Gemini API Key**.
      - Get one for free here: [Google AI Studio](https://aistudio.google.com/app/apikey).
      - Enter it in the settings modal.
    - Create a new lecture!

### Architecture

- **Frontend/Backend**: Next.js (Port 3000)
- **TTS Service**: Python FastAPI (Port 8000)
- **Database**: MongoDB (Port 27017)

### Data Persistence

- User data and lectures are stored in a Docker volume (`mongo_data`).
- Generated audio files are stored in a Docker volume (`uploads_data`).
- Data persists even if you stop the containers. To reset everything, run `docker-compose down -v`.
