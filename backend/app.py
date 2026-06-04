from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch

app = FastAPI()

# Allow frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = "./imdb_bert"
MAX_LENGTH = 256

tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_PATH)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)
model.eval()

id2Label = {
    0: "negative",
    1: "positive"
}

class ReviewRequest(BaseModel):
    text: str

@app.get("/")
def home():
    return {"message": "BERT IMDB Sentiment API is running"}

@app.post("/predict")
def predict_sentiment(request: ReviewRequest):
    text = request.text

    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        max_length=MAX_LENGTH,
    )

    inputs = {key: value.to(device) for key, value in inputs.items()}

    with torch.no_grad():
        logits = model(**inputs).logits

    probs = torch.softmax(logits, dim=1)[0]
    pred_id = torch.argmax(probs).item()

    return {
        "label": id2Label[pred_id],
        "confidence": round(probs[pred_id].item(), 4)
    }