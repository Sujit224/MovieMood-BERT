# 🎬 MovieMood-BERT: Movie Review Sentiment Classifier

MovieMood-BERT is a modern, responsive web application that utilizes a fine-tuned **BERT (Bidirectional Encoder Representations from Transformers)** model to predict the sentiment of movie reviews. 

The project features a lightweight, high-performance **FastAPI** backend that runs real-time inference using PyTorch and Hugging Face Transformers, combined with a premium, glassmorphism-styled **Vanilla HTML/CSS/JS** frontend.

---

## 🚀 Features

- **BERT-powered Inference:** Uses a custom fine-tuned BERT model (trained on the IMDB dataset) to classify movie reviews into **Positive** or **Negative** sentiments.
- **Modern UI Design:** Elegant dark-mode user interface featuring glassmorphic cards, smooth transitions, responsive layouts, and visual indicators.
- **FastAPI Backend:** Fast, asynchronous Python backend API equipped with CORS support for seamless local or production communication.
- **GPU Acceleration Support:** Automatically detects and utilizes CUDA-compatible GPUs for lightning-fast model inference, falling back to CPU when unavailable.

---

## 🛠️ Tech Stack

### Backend
- **Framework:** FastAPI (Python)
- **Model Interface:** Hugging Face `transformers`
- **Tensors & Computation:** PyTorch (`torch`)
- **Validation:** Pydantic
- **Web Server:** Uvicorn

### Frontend
- **Structure:** HTML5 (Semantic elements)
- **Styling:** CSS3 (Custom properties, flexbox, glassmorphism, animations)
- **Interactions:** Vanilla JavaScript (Fetch API)

---

## 📂 Directory Structure

```text
MovieMood-BERT/
├── backend/
│   ├── app.py                # FastAPI main application
│   ├── requirements.txt      # Python dependencies
│   └── imdb_bert/            # Fine-tuned BERT model directory
│       ├── config.json
│       ├── tokenizer.json
│       ├── tokenizer_config.json
│       └── model.safetensors # Model weights (ignored in Git; see Setup)
├── frontend/
│   ├── index.html            # Webpage layout
│   ├── style.css             # Glassmorphism design & animations
│   └── script.js             # API request controller & UI updates
└── .gitignore                # Git ignore patterns
```

---

## ⚙️ Setup & Installation

### Prerequisite: Model Files
The fine-tuned BERT model files should be located in the `backend/imdb_bert/` directory. Ensure you place the following files there:
- `config.json`
- `tokenizer.json`
- `tokenizer_config.json`
- `model.safetensors` (or `pytorch_model.bin`)

> [!NOTE]
> Since model weight files (e.g., `model.safetensors`) are typically larger than 400MB, they are ignored by Git in this repository to prevent large file upload issues.

---

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (optional but recommended):**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows, use: venv\Scripts\activate
   ```

3. **Install the required dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the FastAPI server:**
   ```bash
   uvicorn app:app --reload
   ```
   *The server will start running at `http://127.0.0.1:8000`.*

---

### 2. Frontend Setup

The frontend does not require any build tools or compilation steps. 

1. **Open the frontend folder:**
   ```bash
   cd ../frontend
   ```

2. **Run the webpage:**
   - You can double-click and open `index.html` directly in any modern browser.
   - Alternatively, serve it locally using a light server like VS Code's *Live Server* extension, or python's HTTP server:
     ```bash
     python -m http.server 3000
     ```
     Then navigate to `http://localhost:3000` in your browser.

---

## 📡 API Endpoints

### 1. Home Check
- **Endpoint:** `GET /`
- **Response:**
  ```json
  {
    "message": "BERT IMDB Sentiment API is running"
  }
  ```

### 2. Sentiment Prediction
- **Endpoint:** `POST /predict`
- **Payload:**
  ```json
  {
    "text": "The cinematography was absolute perfection, and the performances were incredibly moving."
  }
  ```
- **Response:**
  ```json
  {
    "label": "positive",
    "confidence": 0.9984
  }
  ```
