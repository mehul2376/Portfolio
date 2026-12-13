import { BrainCircuit, FileText, Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type PortfolioProject = {
  slug: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  problem: string;
  workflow: string[];
  features: string[];
  implementation: string[];
  technologies: string[];
  languages: string[];
  repository: string;
  liveDemo?: string;
  accent: "cyan" | "violet" | "blue";
};

export const projects: PortfolioProject[] = [
  {
    slug: "ai-text-summarizer",
    name: "AI Text Summarizer",
    icon: FileText,
    tagline: "Turn long text and dialogues into concise summaries.",
    description:
      "A browser-based text summarization app backed by a locally loaded T5 sequence-to-sequence model and a FastAPI endpoint.",
    problem:
      "Reading long conversations and documents takes time. This project accepts text and returns a shorter, model-generated summary through a simple web interface.",
    workflow: [
      "A user submits dialogue in the HTML interface.",
      "FastAPI validates the request and cleans whitespace, line breaks, and HTML tags.",
      "The T5 tokenizer pads or truncates the input to 512 tokens.",
      "The T5 model generates a summary with beam search, which is returned to the page.",
    ],
    features: [
      "T5 Transformer summarization using a local model and tokenizer.",
      "FastAPI POST endpoint with a Pydantic request schema.",
      "Input cleaning, tokenization, truncation, and padding.",
      "Beam-search generation with a maximum output length of 150 tokens.",
      "Responsive single-page form with processing and error feedback.",
      "FastAPI's interactive API documentation.",
    ],
    implementation: [
      "The model and tokenizer are loaded from the repository's _save_summary_model directory.",
      "Inference selects Apple MPS, CUDA, or CPU depending on availability.",
      "The /summarize/ endpoint accepts a dialogue field and returns a summary.",
      "The HTML page calls the endpoint with fetch and displays the generated result.",
    ],
    technologies: [
      "FastAPI",
      "Hugging Face Transformers",
      "T5",
      "PyTorch",
      "Pydantic",
      "Jinja2",
      "Uvicorn",
      "HTML",
      "CSS",
    ],
    languages: ["Python", "HTML", "CSS", "JavaScript"],
    repository: "https://github.com/mehul2376/text_summarizer",
    accent: "cyan",
  },
  {
    slug: "house-price-prediction",
    name: "House Price Prediction",
    icon: Home,
    tagline: "A complete baseline regression workflow for housing prices.",
    description:
      "A Jupyter notebook that prepares housing data, trains a Linear Regression model, predicts sale prices, and measures test-set performance.",
    problem:
      "Estimate a home's sale price from property characteristics, while making the data preparation and model evaluation steps explicit and reproducible.",
    workflow: [
      "Load and explore the housing CSV with Pandas.",
      "Clean missing values and remove the unnecessary Id column.",
      "One-hot encode categorical columns and split features from SalePrice.",
      "Create training and test sets, then scale features with StandardScaler.",
      "Fit Linear Regression, make predictions, and calculate evaluation metrics.",
    ],
    features: [
      "Exploratory inspection of the dataset and its statistics.",
      "Missing-value handling and categorical one-hot encoding.",
      "Train/test split and feature scaling.",
      "Sale-price prediction with Scikit-learn Linear Regression.",
      "Evaluation using R², MAE, RMSE, and MAPE.",
      "Notebook-reported baseline: R² 0.3741, MAE 30,829.94, RMSE 41,138.56, MAPE 0.1874.",
    ],
    implementation: [
      "The notebook uses housing features including lot area, zoning, building type, year built, and basement area.",
      "SalePrice is the target; the README reports 2,919 records, 13 original columns, and 33 features after preprocessing.",
      "The README identifies the reported scores as the current baseline test-set results.",
    ],
    technologies: ["Pandas", "NumPy", "Scikit-learn", "Jupyter Notebook"],
    languages: ["Python"],
    repository: "https://github.com/mehul2376/house_price_predictor",
    accent: "violet",
  },
  {
    slug: "ai-video-assistant-rag",
    name: "AI Video & Meeting Assistant",
    icon: BrainCircuit,
    tagline: "Convert video and audio into meeting notes you can query.",
    description:
      "A Streamlit meeting-intelligence app that transcribes YouTube or local media, generates structured notes, and answers transcript-grounded questions with retrieval-augmented generation.",
    problem:
      "Reviewing recordings to find decisions and follow-ups is laborious. This app turns a recording into a transcript, summary, action items, decisions, open questions, and a question-answering interface.",
    workflow: [
      "Accept a YouTube URL or local audio/video path and convert the audio with yt-dlp, FFmpeg, and PyDub as needed.",
      "Split audio into chunks and transcribe English with Whisper or Hindi/Hinglish with Sarvam AI translation.",
      "Create a transcript and generate a title, summary, action items, key decisions, and open questions with a Groq-backed LangChain pipeline.",
      "Split and embed transcript passages, then store them in Chroma for retrieval.",
      "Retrieve relevant transcript passages and use them as context for meeting Q&A.",
    ],
    features: [
      "YouTube URL and local media input.",
      "English transcription with Whisper and Hindi/Hinglish-to-English transcription with Sarvam AI.",
      "Structured meeting title, summary, action items, key decisions, and open questions.",
      "Transcript Q&A using LangChain, Chroma, and Hugging Face sentence-transformer embeddings.",
      "Retry/backoff handling for Groq rate limits.",
      "Streamlit dashboard with transcript, result cards, and chat history.",
    ],
    implementation: [
      "The Streamlit interface calls separate audio-processing, transcription, summarization, extraction, and RAG modules.",
      "English audio uses a local Whisper backend; Hinglish audio is sent to Sarvam's speech-to-text-translate API.",
      "Transcript chunks are embedded with all-MiniLM-L6-v2 and retrieved from a persistent Chroma collection.",
      "The RAG prompt instructs the model to answer from retrieved transcript context and acknowledge when the transcript lacks an answer.",
      "Groq and Sarvam credentials are read from environment variables; the repository provides an .env.example.",
    ],
    technologies: [
      "Streamlit",
      "LangChain",
      "Groq",
      "ChromaDB",
      "Hugging Face Sentence Transformers",
      "Whisper",
      "Sarvam AI",
      "yt-dlp",
      "PyDub",
      "FFmpeg",
    ],
    languages: ["Python"],
    repository: "https://github.com/mehul2376/AI-Video-Assistant-With-RAG",
    accent: "blue",
  },
];
