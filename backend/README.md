# Crew Commerce Backend

FastAPI backend for the Crew Commerce e-commerce application specializing in Apple products for the Ghanaian market.

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry point
│   ├── api/                 # API routes
│   │   └── __init__.py
│   ├── core/                # Core functionality (config, security, etc.)
│   │   └── __init__.py
│   ├── models/              # Database models
│   │   └── __init__.py
│   └── schemas/             # Pydantic models for request/response
│       └── __init__.py
├── requirements.txt         # Python dependencies
├── Dockerfile              # Docker configuration
└── README.md               # This file
```

## Getting Started

### Local Development

1. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the development server:
   ```bash
   uvicorn app.main:app --reload
   ```

4. Open your browser and navigate to `http://localhost:8000`
   - API documentation: `http://localhost:8000/docs`
   - Alternative docs: `http://localhost:8000/redoc`

### Docker

1. Build the Docker image:
   ```bash
   docker build -t crew-commerce-backend .
   ```

2. Run the container:
   ```bash
   docker run -p 8000:8000 crew-commerce-backend
   ```

## Testing

Run tests using pytest:
```bash
pytest
```

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check endpoint
- `GET /docs` - Interactive API documentation (Swagger UI)
- `GET /redoc` - Alternative API documentation (ReDoc)