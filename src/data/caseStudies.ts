/**
 * Long-form project write-ups. Every technical detail here is taken from the
 * project's own source code / README (or, for Sentinel-X, from the CV).
 */

export interface ArchStage {
  id: string;
  label: string;
  detail: string;
  module?: string;
  tech: string[];
}

export interface Pipeline {
  title: string;
  caption: string;
  stages: ArchStage[];
}

export interface CaseStudy {
  id: string;
  problem: string;
  approach: string[];
  facts: { label: string; value: string }[];
  pipelines: Pipeline[];
  dataModel?: {
    title: string;
    caption: string;
    tables: { name: string; fields: string[] }[];
  };
  nextSteps?: string[];
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "sentinel-x": {
    id: "sentinel-x",
    problem:
      "IoT devices talk over lightweight protocols like MQTT that are easy to abuse — brute-force logins, floods, DoS, SlowITe and malformed payloads. Security teams need to see these attacks as they happen, understand how risky they are, and know what to do next.",
    approach: [
      "Sentinel-X replays the MQTTEEB-D IoT security dataset (222,813 samples) as if it were live network traffic, so detection can be tested end to end in real time rather than only offline.",
      "Each packet is classified into one of six MQTT/TCP traffic classes by a model chosen from a benchmark of Decision Tree, Random Forest, HistGradientBoosting and GRU — trained through a pipeline built to avoid target leakage.",
      "Every classified event gets an explainable 0–100 risk score, and a Q-learning agent recommends a (simulated) defensive response. Results stream over WebSockets to a live SOC dashboard.",
    ],
    facts: [
      { label: "Dataset", value: "MQTTEEB-D · 222,813 samples" },
      { label: "Traffic classes", value: "6 (MQTT / TCP)" },
      { label: "Models benchmarked", value: "4 (DT · RF · HGB · GRU)" },
      { label: "Best test accuracy", value: "91.4%" },
      { label: "Macro F1", value: "~84%" },
      { label: "Risk score", value: "Explainable, 0–100" },
    ],
    pipelines: [
      {
        title: "Detection & Response Pipeline",
        caption: "How a packet travels from the dataset to the analyst's screen.",
        stages: [
          {
            id: "replay",
            label: "Dataset Replay Engine",
            detail:
              "Streams MQTTEEB-D records as a live packet feed, with speed control and attack filtering so specific scenarios can be replayed on demand.",
            tech: ["Python"],
          },
          {
            id: "classify",
            label: "Traffic Classifier",
            detail:
              "Classifies each packet into one of six MQTT/TCP traffic classes — legitimate traffic plus brute-force, DoS, flood, SlowITe and malformed-payload attacks. The model was selected from a leakage-free benchmark (best: 91.4% accuracy, ~84% macro F1).",
            tech: ["Scikit-Learn", "TensorFlow/Keras"],
          },
          {
            id: "risk",
            label: "Risk Scoring",
            detail:
              "Turns each prediction into an explainable 0–100 threat-risk score so analysts can prioritise what matters.",
            tech: ["Python"],
          },
          {
            id: "defense",
            label: "Q-Learning Defense Agent",
            detail:
              "A reinforcement-learning agent that recommends a defensive response for the current threat state. Mitigation is simulated, not applied to real infrastructure.",
            tech: ["Q-learning"],
          },
          {
            id: "api",
            label: "API & Live Stream",
            detail:
              "A FastAPI backend pushes classified events, risk scores and recommendations to the browser over WebSockets; events are stored in SQLite.",
            tech: ["FastAPI", "WebSockets", "SQLite"],
          },
          {
            id: "dashboard",
            label: "SOC Dashboard",
            detail:
              "A real-time security-operations dashboard showing live telemetry, classified packets, risk scores and recommended actions.",
            tech: ["Next.js", "React", "Tailwind CSS", "Recharts"],
          },
        ],
      },
    ],
  },

  "gesture-aid": {
    id: "gesture-aid",
    problem:
      "People who are hearing or speech impaired often can't be understood by those who don't know sign language. Static hand-pose classifiers miss most real signs, because signs are movements, not single poses.",
    approach: [
      "Gesture-Aid reads a webcam feed, extracts 3D hand landmarks for both hands with MediaPipe, and keeps a rolling window of the last 30 frames — so the model sees the motion of a sign, not a snapshot.",
      "A two-layer PyTorch LSTM classifies each 30-frame window. A temporal smoother then only accepts a word when the model is confident and several consecutive windows agree, which stops flickering and repeated words.",
      "Accepted words build up a sentence that can be spoken aloud with an offline text-to-speech engine, all shown in a desktop dashboard with live FPS and latency. Data collection, training and evaluation scripts are included end to end.",
    ],
    facts: [
      { label: "Features per frame", value: "126 (21 landmarks × 3 coords × 2 hands)" },
      { label: "Sequence window", value: "30 frames" },
      { label: "Model", value: "2-layer LSTM · 128 hidden · dropout 0.2" },
      { label: "Training", value: "Adam · lr 0.001 · 50 epochs · batch 32" },
      { label: "Vocabulary", value: "16 words + SPACE / DELETE / CLEAR" },
      { label: "Acceptance rule", value: "≥ 0.7 confidence · 5-frame agreement" },
    ],
    pipelines: [
      {
        title: "Real-Time Recognition",
        caption: "What happens on every webcam frame. Click a stage for details.",
        stages: [
          {
            id: "capture",
            label: "Webcam Capture",
            detail: "OpenCV reads frames from the webcam and passes them to the hand detector.",
            module: "app.py",
            tech: ["OpenCV"],
          },
          {
            id: "detect",
            label: "Hand Detection",
            detail:
              "MediaPipe Hands tracks up to two hands per frame and returns 21 3D landmarks for each, along with left/right handedness.",
            module: "recognition/hand_detector.py · HandDetector",
            tech: ["MediaPipe"],
          },
          {
            id: "features",
            label: "Feature Extraction",
            detail:
              "Landmarks are flattened into a fixed 126-value vector (63 per hand). A missing hand is zero-filled, so the model always gets the same shape.",
            module: "recognition/feature_extractor.py · extract_features",
            tech: ["NumPy"],
          },
          {
            id: "window",
            label: "30-Frame Window",
            detail:
              "A rolling buffer keeps the latest 30 feature vectors, forming a [1, 30, 126] tensor that captures the motion of the sign.",
            module: "app.py",
            tech: ["PyTorch"],
          },
          {
            id: "lstm",
            label: "LSTM Inference",
            detail:
              "SignLanguageLSTM — 2 stacked LSTM layers (128 hidden units, dropout 0.2) followed by a linear layer — outputs a probability for every word in the vocabulary.",
            module: "models/sign_language_model.py · SignLanguageLSTM",
            tech: ["PyTorch"],
          },
          {
            id: "smooth",
            label: "Temporal Smoothing",
            detail:
              "Rejects predictions below 0.7 confidence, requires agreement across a 5-prediction window, and applies a 20-frame cooldown so the same word isn't added twice.",
            module: "recognition/temporal_smoother.py · TemporalSmoother",
            tech: ["Python"],
          },
          {
            id: "output",
            label: "Sentence & Speech",
            detail:
              "Accepted words build a sentence (with SPACE, DELETE and CLEAR gestures for editing) that can be spoken aloud offline with pyttsx3 on a background thread.",
            module: "utils/tts.py · TextToSpeech",
            tech: ["pyttsx3"],
          },
          {
            id: "ui",
            label: "Desktop Dashboard",
            detail:
              "A CustomTkinter dashboard shows the camera feed, the current prediction and confidence, FPS, latency and the sentence so far.",
            module: "ui/dashboard.py · SignLanguageDashboard",
            tech: ["CustomTkinter"],
          },
        ],
      },
      {
        title: "Training Workflow",
        caption: "How the model is built from self-recorded gestures.",
        stages: [
          {
            id: "collect",
            label: "Collect Sequences",
            detail:
              "Record each word as repeated 30-frame sequences from the webcam; landmarks are saved as feature arrays per sequence.",
            module: "training/collect_data.py",
            tech: ["OpenCV", "MediaPipe"],
          },
          {
            id: "train",
            label: "Train LSTM",
            detail:
              "80/20 train/validation split, Adam optimiser (lr 0.001), batch size 32, 50 epochs. Saves the model weights and the label map.",
            module: "training/train.py",
            tech: ["PyTorch", "Scikit-Learn"],
          },
          {
            id: "evaluate",
            label: "Evaluate",
            detail: "Reports accuracy, precision and F1-score and saves a confusion matrix.",
            module: "training/evaluate.py",
            tech: ["Scikit-Learn"],
          },
        ],
      },
    ],
    nextSteps: [
      "Add facial landmarks for signs that depend on facial expression.",
      "Move to continuous sign recognition with a Transformer-based model.",
      "Add data augmentation (rotation, scaling) to the training pipeline.",
    ],
  },

  athenaeum: {
    id: "athenaeum",
    problem:
      "Small libraries often track books, members and loans on paper or in spreadsheets, which makes it hard to know what's available, who has what, and how the collection is being used.",
    approach: [
      "Athenaeum is a Flask web app backed by SQLite. Librarians can add and browse books and members, issue a book to a member and record its return.",
      "A dashboard summarises the library at a glance — total books, books currently available, total members and the most recent transactions.",
      "Book status is kept in sync with circulation: issuing a book marks it as issued, and returning it makes it available again.",
    ],
    facts: [
      { label: "Backend", value: "Flask 3 · Python" },
      { label: "Database", value: "SQLite · 3 related tables" },
      { label: "Pages", value: "Dashboard · Books · Members · Circulation" },
      { label: "Dashboard stats", value: "Books · Available · Members · Recent 5 loans" },
    ],
    pipelines: [
      {
        title: "Application Architecture",
        caption: "A classic server-rendered Flask app. Click a layer for details.",
        stages: [
          {
            id: "ui",
            label: "Templates & UI",
            detail:
              "Jinja templates for the dashboard, books, members and circulation pages, sharing a common base layout and stylesheet.",
            module: "templates/*.html · static/style.css",
            tech: ["HTML", "CSS", "JavaScript", "Jinja"],
          },
          {
            id: "routes",
            label: "Flask Routes",
            detail:
              "Routes for the dashboard (/), books (/books, /books/add), members (/members, /members/add) and circulation (/circulation, /circulation/issue, /circulation/return/<id>).",
            module: "app.py",
            tech: ["Flask"],
          },
          {
            id: "data",
            label: "Data Access",
            detail:
              "Opens SQLite connections, creates the schema on first run and seeds sample data when the tables are empty.",
            module: "database.py · get_db_connection / init_db",
            tech: ["sqlite3"],
          },
          {
            id: "db",
            label: "SQLite Database",
            detail: "A single-file database holding books, members and loan transactions.",
            module: "library.db",
            tech: ["SQLite3"],
          },
        ],
      },
    ],
    dataModel: {
      title: "Data Model",
      caption: "Transactions link a book to the member who borrowed it.",
      tables: [
        { name: "books", fields: ["id", "title", "author", "isbn (unique)", "status"] },
        { name: "members", fields: ["id", "name", "email (unique)", "phone"] },
        {
          name: "transactions",
          fields: ["id", "book_id → books", "member_id → members", "issue_date", "return_date"],
        },
      ],
    },
  },

  "smart-retail": {
    id: "smart-retail",
    problem:
      "Automated stores need several kinds of intelligence at once — recognising products, recognising returning customers, understanding feedback and spotting customers who might leave.",
    approach: [
      "Smart Retail AI brings four independent ML modules together in one multi-page Streamlit app, each with its own page and its own training script.",
      "Products are classified from colour-histogram features with a Random Forest; customers are detected with a Haar cascade and recognised with an LBPH face recogniser that retrains when a new face is registered.",
      "Reviews are scored with a TF-IDF + Logistic Regression pipeline, churn is predicted with a Random Forest over scaled and one-hot-encoded customer data, and every prediction is logged to SQLite for the analytics page.",
    ],
    facts: [
      { label: "AI modules", value: "4 + analytics dashboard" },
      { label: "App", value: "Streamlit multi-page · 5 pages" },
      { label: "Image features", value: "96-bin RGB colour histogram" },
      { label: "Face recognition", value: "Haar cascade + LBPH" },
      { label: "Sentiment", value: "TF-IDF + Logistic Regression" },
      { label: "Churn", value: "Random Forest (100 trees)" },
    ],
    pipelines: [
      {
        title: "Intelligence Modules",
        caption: "Four models behind one dashboard. Click a module for details.",
        stages: [
          {
            id: "image",
            label: "Product Classification",
            detail:
              "Resizes images to 128×128 and extracts a normalised 32-bin histogram per colour channel (96 features), classified by a 50-tree Random Forest.",
            module: "modules/image_classification.py",
            tech: ["OpenCV", "Scikit-Learn"],
          },
          {
            id: "face",
            label: "Face Recognition",
            detail:
              "Detects faces with OpenCV's Haar cascade and recognises registered customers with an LBPH recogniser, retrained whenever a new face is registered.",
            module: "modules/face_recognition.py",
            tech: ["OpenCV"],
          },
          {
            id: "sentiment",
            label: "Sentiment Analysis",
            detail:
              "A TF-IDF vectoriser (English stop words removed) feeding Logistic Regression; works on single reviews or whole CSV files.",
            module: "modules/sentiment_analysis.py",
            tech: ["Scikit-Learn", "Pandas"],
          },
          {
            id: "churn",
            label: "Churn Prediction",
            detail:
              "A pipeline that scales numeric and one-hot-encodes categorical customer features before a 100-tree Random Forest; also exposes feature importances.",
            module: "modules/churn_prediction.py",
            tech: ["Scikit-Learn", "Pandas"],
          },
          {
            id: "logs",
            label: "Prediction Logging",
            detail:
              "Customers and every classification, sentiment and churn prediction are logged to SQLite.",
            module: "utils/db.py",
            tech: ["SQLite"],
          },
          {
            id: "analytics",
            label: "Analytics Dashboard",
            detail: "A Streamlit page that charts KPIs and prediction history.",
            module: "pages/5_Analytics.py",
            tech: ["Streamlit", "Plotly"],
          },
        ],
      },
      {
        title: "Setup & Training",
        caption: "One command prepares everything.",
        stages: [
          {
            id: "data",
            label: "Generate Sample Data",
            detail: "Creates sample datasets for products, reviews and customers.",
            module: "data/generate_samples.py",
            tech: ["Pandas", "NumPy"],
          },
          {
            id: "train",
            label: "Train Models",
            detail: "Trains the product classifier, sentiment pipeline and churn model and saves them with joblib.",
            module: "training/train_*.py",
            tech: ["Scikit-Learn", "joblib"],
          },
          {
            id: "init",
            label: "Initialise Database",
            detail: "Creates the SQLite database used for customers and prediction logs.",
            module: "setup.py",
            tech: ["SQLite"],
          },
        ],
      },
    ],
  },
};
