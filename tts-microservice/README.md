# TTS Microservice

A FastAPI-based Text-to-Speech microservice that generates audio lectures from topics using AI-generated content and Edge TTS.

## Features

- 🎯 **AI-Powered Content Generation**: Uses Google Gemini 2.5 Flash to generate engaging, educational content
- 🎤 **High-Quality TTS**: Leverages Microsoft Edge TTS for natural-sounding speech synthesis
- 📚 **Chunked Lectures**: Breaks down topics into coherent, connected parts for better learning
- 🔄 **Async Processing**: Handles multiple requests efficiently with async/await
- 💾 **Local Testing Mode**: Save files locally for development and testing
- ☁️ **Cloud Ready**: Built-in support for R2 cloud storage (Cloudflare)

## Architecture

```
app/
├── main.py           # FastAPI application and routes
├── tts_logic.py      # Core TTS and content generation logic
└── utils.py          # Helper functions for audio processing and utilities
```

## Prerequisites

- Python 3.8+
- Google Gemini API key
- Internet connection (for AI content generation and TTS)

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd tts-microservice
   ```

2. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```

   To get a Gemini API key:

   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Create a new API key
   - Copy it to your `.env` file

## Usage

### Starting the Server

```bash
# Development mode with auto-reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Production mode
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### API Documentation

Once the server is running, you can access:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### API Endpoints

#### `GET /`

Health check endpoint that returns a welcome message.

**Response:**

```json
{
  "message": "Welcome to the TTS API- Generate audio lectures from text"
}
```

#### `POST /generate-audio`

Generate an audio lecture from a topic.

**Request Body:**

```json
{
  "userId": "user123",
  "topic": "Machine Learning Basics",
  "chunks": 3
}
```

**Parameters:**

- `userId` (string): Unique identifier for the user
- `topic` (string): The topic to generate a lecture about
- `chunks` (integer, optional): Number of lecture segments (default: 3)

**Response:**

```json
{
  "audio_url": "C:\\path\\to\\local_uploads\\user123\\machine-learning-basics-1726329600.mp3",
  "text_url": "C:\\path\\to\\local_uploads\\user123\\machine-learning-basics-1726329600.txt"
}
```

### Example Usage with cURL

```bash
# Test the health endpoint
curl http://localhost:8000/

# Generate an audio lecture
curl -X POST "http://localhost:8000/generate-audio" \
     -H "Content-Type: application/json" \
     -d '{
       "userId": "user123",
       "topic": "Introduction to Python Programming",
       "chunks": 4
     }'
```

### Example Usage with Python

```python
import requests

# Generate audio lecture
response = requests.post("http://localhost:8000/generate-audio", json={
    "userId": "user123",
    "topic": "Artificial Intelligence Fundamentals",
    "chunks": 3
})

result = response.json()
print(f"Audio file: {result['audio_url']}")
print(f"Text file: {result['text_url']}")
```

## Configuration

### Local vs Production Mode

The service currently runs in **local mode** for testing:

- Files are saved to `./local_uploads/{userId}/` directory
- Returns absolute file paths instead of URLs

To switch to **production mode** (R2 cloud storage):

1. Uncomment the R2 upload lines in `tts_logic.py`
2. Comment out the local file saving lines
3. Configure your R2 credentials

### Customization

#### Content Generation

- Modify the `system_instruction` in `generate_chunked_lecture()` to change the teaching style
- Adjust the `thinking_budget` for different response speeds vs quality trade-offs

#### TTS Settings

- Configure voice, speed, and other TTS parameters in the `utils.py` file
- Change the audio format or quality settings as needed

## Development

### Project Structure

```
tts-microservice/
├── app/
│   ├── main.py              # FastAPI app and routes
│   ├── tts_logic.py         # Core business logic
│   └── utils.py             # Utility functions
├── local_uploads/           # Local file storage (created at runtime)
├── requirements.txt         # Python dependencies
├── .env                     # Environment variables (create this)
└── README.md               # This file
```

### Dependencies

- **FastAPI**: Modern web framework for APIs
- **google.genai**: Google Generative AI SDK (Gemini)
- **edge-tts**: Microsoft Edge Text-to-Speech
- **pydub**: Audio processing and manipulation
- **python-dotenv**: Environment variable management
- **boto3**: AWS/R2 cloud storage integration

### Running Tests

```bash
# Run the server in test mode
uvicorn app.main:app --reload

# Test with a sample request
curl -X POST "http://localhost:8000/generate-audio" \
     -H "Content-Type: application/json" \
     -d '{"userId": "test", "topic": "Test Topic", "chunks": 2}'
```

## Troubleshooting

### Common Issues

1. **Import Errors**

   ```bash
   # Make sure all dependencies are installed
   pip install -r requirements.txt
   ```

2. **API Key Issues**

   - Ensure `GEMINI_API_KEY` is set in your `.env` file
   - Verify the API key is valid and has quota available

3. **Port Already in Use**

   ```bash
   # Use a different port
   uvicorn app.main:app --port 8001
   ```

4. **Permission Errors**
   - Ensure the application has write permissions for the `local_uploads` directory

### Logs and Debugging

The application outputs useful information:

- 🧹 File cleanup messages
- ⏰ Timeout and error handling
- 📁 File creation and processing status

## Performance Considerations

- **Thinking Budget**: Set to 0 for faster responses (current configuration)
- **Chunk Size**: Smaller chunks = faster processing but more API calls
- **Concurrent Requests**: FastAPI handles multiple requests efficiently
- **File Cleanup**: Temporary files are automatically cleaned up after processing

## Security Notes

- Store API keys securely in environment variables
- Validate user inputs to prevent injection attacks
- Consider rate limiting for production deployments
- Sanitize file names and paths

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:

1. Check the troubleshooting section
2. Review the API documentation at `/docs`
3. Create an issue in the repository
