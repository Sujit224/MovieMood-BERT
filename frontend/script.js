const reviewInput = document.getElementById("reviewInput");
const predictBtn = document.getElementById("predictBtn");
const loader = document.getElementById("loader");
const resultBox = document.getElementById("resultBox");
const sentimentText = document.getElementById("sentimentText");
const confidenceText = document.getElementById("confidenceText");
const errorText = document.getElementById("errorText");

const API_URL = "http://127.0.0.1:8000/predict";

predictBtn.addEventListener("click", predictSentiment);

async function predictSentiment() {
  const review = reviewInput.value.trim();

  if (review.length === 0) {
    showError("Please enter a movie review first.");
    return;
  }

  clearUI();
  setLoading(true);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: review
      })
    });

    if (!response.ok) {
      throw new Error("Backend returned an error.");
    }

    const data = await response.json();

    showResult(data.label, data.confidence);

  } catch (error) {
    showError("Could not connect to backend. Make sure FastAPI is running on port 8000.");
    console.error(error);
  } finally {
    setLoading(false);
  }
}

function showResult(label, confidence) {
  resultBox.classList.remove("hidden");

  sentimentText.textContent = label;

  sentimentText.classList.remove("positive", "negative");

  if (label.toLowerCase() === "positive") {
    sentimentText.classList.add("positive");
  } else {
    sentimentText.classList.add("negative");
  }

  const confidencePercent = (confidence * 100).toFixed(2);
  confidenceText.textContent = `Confidence: ${confidencePercent}%`;
}

function showError(message) {
  errorText.textContent = message;
}

function clearUI() {
  errorText.textContent = "";
  resultBox.classList.add("hidden");
  sentimentText.textContent = "";
  confidenceText.textContent = "";
}

function setLoading(isLoading) {
  if (isLoading) {
    loader.classList.remove("hidden");
    predictBtn.disabled = true;
    predictBtn.textContent = "Predicting...";
  } else {
    loader.classList.add("hidden");
    predictBtn.disabled = false;
    predictBtn.textContent = "Predict Sentiment";
  }
}