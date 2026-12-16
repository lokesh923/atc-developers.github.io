"""ATE guide part 3: the AI and advanced-engineering specialty described in the ATE job posting."""
P3 = "3|The ATE specialty|Machine learning, deep learning, NLP and generative AI, building prototypes and a portfolio that proves you can do the job."

COSINE_CODE = '''import math

def embed(text, vocab):
    """Toy bag-of-words embedding: count of each vocabulary word."""
    words = text.lower().split()
    return [words.count(w) for w in vocab]

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb) if na and nb else 0.0

def retrieve(question, docs, k=1):
    vocab = sorted({w for d in docs + [question] for w in d.lower().split()})
    q = embed(question, vocab)
    scored = sorted(docs, key=lambda d: cosine(q, embed(d, vocab)), reverse=True)
    return scored[:k]

docs = ["leave policy allows 18 days of paid leave",
        "laptops are refreshed every three years",
        "joining bonus is paid with the first salary"]
print(retrieve("how many days of paid leave", docs))'''
COSINE_OUT = "['leave policy allows 18 days of paid leave']"

LOGREG_CODE = '''import math

def train_logreg(X, y, lr=0.5, epochs=2000):
    w = [0.0] * len(X[0])
    b = 0.0
    for _ in range(epochs):
        gw = [0.0] * len(w)
        gb = 0.0
        for xi, yi in zip(X, y):
            p = 1 / (1 + math.exp(-(sum(wj * xj for wj, xj in zip(w, xi)) + b)))
            err = p - yi                      # gradient of log-loss
            gw = [g + err * xj for g, xj in zip(gw, xi)]
            gb += err
        w = [wj - lr * g / len(X) for wj, g in zip(w, gw)]
        b -= lr * gb / len(X)
    return w, b

def predict(w, b, x):
    return 1 if sum(wj * xj for wj, xj in zip(w, x)) + b > 0 else 0

# hours studied, mock tests taken -> cleared (1) or not (0)
X = [[1, 0], [2, 1], [3, 1], [6, 4], [7, 5], [8, 6]]
y = [0, 0, 0, 1, 1, 1]
w, b = train_logreg(X, y)
print([predict(w, b, x) for x in [[2, 0], [7, 4]]])'''
LOGREG_OUT = "[0, 1]"

API_CODE = '''# A minimal model-serving API (FastAPI). Run: uvicorn app:app --reload
from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI()
model = joblib.load("model.joblib")          # trained scikit-learn pipeline

class Ticket(BaseModel):
    text: str

@app.post("/classify")
def classify(t: Ticket):
    label = model.predict([t.text])[0]
    score = float(model.predict_proba([t.text]).max())
    return {"label": label, "confidence": round(score, 3)}'''

CHAPTERS = [
{
"part": P3,
"title": "Machine learning fundamentals",
"intro": "The ATE posting asks for deep learning models and NLP solutions. Interviewers will check that you understand the fundamentals underneath, not just library calls. Learn these 20 questions until you can explain each with an example.",
"topics": ["The ML workflow", "Core algorithms", "Evaluation and metrics", "Overfitting and regularisation", "Logistic regression from scratch"],
"blocks": [
("h", "The ML workflow"),
("steps", [
 ("Frame the problem", "Business goal → ML task (classification, regression, ranking, generation) → success metric."),
 ("Get and understand data", "Sources, labels, size, quality, class balance, leakage risks."),
 ("Prepare features", "Clean, encode categories, scale numbers, split into train, validation and test before any fitting."),
 ("Baseline first", "A simple model (majority class, logistic regression) sets the bar to beat."),
 ("Train, tune and evaluate", "Cross-validation, hyperparameter search, error analysis on the validation set."),
 ("Deploy and monitor", "Serve behind an API, log predictions, watch for drift, retrain on schedule."),
]),
("qa", [
 ("Supervised vs unsupervised vs reinforcement learning?", "<p>Supervised learns from labelled examples (spam detection). Unsupervised finds structure without labels (customer segmentation with clustering). Reinforcement learning learns actions through rewards (game playing, recommendation policies). Self-supervised learning creates labels from the data itself, such as predicting the next word, which is how large language models are pre-trained.</p>"),
 ("Explain the bias-variance trade-off.", "<p>Bias is error from overly simple assumptions (underfitting); variance is error from sensitivity to the training data (overfitting). Increasing model complexity lowers bias but raises variance. The goal is the lowest total error on unseen data, found with validation.</p>"),
 ("How does linear regression work, and what does it minimise?", "<p>It fits y = w·x + b by minimising mean squared error, solved in closed form (normal equation) or with gradient descent. Assumptions: linear relationship, independent errors, constant variance; check residuals.</p>"),
 ("Why is logistic regression a classification model despite its name?", "<p>It applies the sigmoid to a linear score to get a probability between 0 and 1 and is trained with log-loss (cross-entropy). A threshold (often 0.5, tuned for the business) turns probabilities into classes.</p>"),
 ("How does a decision tree choose a split?", "<p>It tries features and thresholds and chooses the split that most reduces impurity: Gini impurity or entropy (information gain) for classification, variance for regression. Trees overfit easily; limit depth or minimum samples per leaf.</p>"),
 ("Random forest vs gradient boosting?", "<p>Random forest trains many deep trees in parallel on bootstrap samples with random feature subsets and averages them (reduces variance). Gradient boosting trains shallow trees sequentially, each correcting the previous errors (reduces bias); usually more accurate on tabular data but needs careful tuning (learning rate, number of trees).</p>"),
 ("How does k-means clustering work? What are its limitations?", "<p>Pick k centroids, assign each point to the nearest, move each centroid to the mean of its points, repeat until stable. Limitations: k must be chosen (elbow or silhouette method), sensitive to initialisation (use k-means++) and scale, assumes roughly spherical clusters.</p>"),
 ("What is gradient descent? Batch vs stochastic vs mini-batch?", "<p>Iteratively move parameters opposite to the gradient of the loss. Batch uses all data per step (stable, slow); stochastic uses one example (noisy, fast); mini-batch (for example 32–256 examples) balances both and suits GPUs. Optimisers such as Adam adapt the learning rate per parameter.</p>"),
 ("Precision, recall and F1: when does each matter?", "<p>Precision = TP / (TP + FP): of predicted positives, how many are right (matters when false alarms are costly, such as spam filtering). Recall = TP / (TP + FN): of actual positives, how many we caught (matters when misses are costly, such as disease or fraud). F1 is their harmonic mean.</p>"),
 ("What do ROC-AUC and PR-AUC measure?", "<p>ROC-AUC is the probability that the model ranks a random positive above a random negative, across all thresholds. On heavily imbalanced data, PR-AUC (precision-recall curve) is more informative because ROC can look good while precision is poor.</p>"),
 ("How do you handle imbalanced classes?", "<p>Use suitable metrics (recall, F1, PR-AUC); class weights in the loss; resampling (undersample the majority, oversample or SMOTE the minority, only on training data); threshold tuning; collecting more minority examples.</p>"),
 ("What is cross-validation and why use it?", "<p>k-fold cross-validation trains on k − 1 folds and validates on the remaining one, rotating k times. It gives a more reliable estimate than a single split and helps tune hyperparameters. Use stratified folds for classification and time-based splits for time series.</p>"),
 ("What is data leakage? Give an example.", "<p>Information from outside the training data, or from the future, leaks into features, inflating test scores. Examples: scaling with statistics computed on the full dataset before splitting; a feature such as “refund issued” when predicting fraud; random splits on time-series data.</p>"),
 ("L1 vs L2 regularisation?", "<p>Both add a penalty on weights to reduce overfitting. L1 (lasso) adds the sum of absolute values and drives some weights to exactly zero (feature selection). L2 (ridge) adds the sum of squares and shrinks weights smoothly. Elastic net combines both.</p>"),
 ("Why scale features, and which models need it?", "<p>Distance- and gradient-based models (k-NN, SVM, k-means, linear models with regularisation, neural networks) are affected by feature scale. Tree-based models are not. Fit the scaler on training data only.</p>"),
 ("How would you handle missing values?", "<p>Understand why values are missing; drop columns with mostly missing data; impute with median or mode, or model-based imputation; add a “was missing” indicator feature; some models (gradient boosting libraries) handle missing values natively.</p>"),
 ("What is feature engineering? Give two examples.", "<p>Creating informative inputs from raw data: extracting day of week and hour from a timestamp; ratios such as debt-to-income; text length and keyword counts; aggregates such as a customer's average order value over 30 days.</p>"),
 ("How do you choose hyperparameters?", "<p>Grid search for small spaces, random search (usually more efficient), or Bayesian optimisation; always evaluated with cross-validation on training data; final evaluation once on the held-out test set.</p>"),
 ("What is the curse of dimensionality?", "<p>As dimensions grow, data becomes sparse and distances become less meaningful, so models need far more data. Remedies: feature selection, dimensionality reduction (PCA), regularisation, embeddings.</p>"),
 ("Explain PCA in simple terms.", "<p>PCA finds new axes (principal components) along which the data varies most, ordered by explained variance. Keeping the top few compresses data while preserving most information; used for visualisation, noise reduction and speed.</p>"),
]),
("h", "Logistic regression from scratch"),
("p", "Implementing a model without libraries is a strong interview signal. This version uses only Python's standard library and is tested:"),
("verified", LOGREG_CODE, LOGREG_OUT),
]},
{
"part": P3,
"title": "Deep learning, NLP and generative AI",
"intro": "This is the heart of the ATE job description: deep learning models and NLP solutions. Expect questions from neural network basics up to transformers, retrieval-augmented generation and responsible use of large language models.",
"topics": ["Neural networks", "CNNs and RNNs", "Transformers and attention", "LLMs, prompting, RAG and fine-tuning", "Evaluation and responsible AI"],
"blocks": [
("qa", [
 ("How does a neural network learn?", "<p>Forward pass: inputs flow through layers of weighted sums and non-linear activations to a prediction. A loss measures the error. Backpropagation applies the chain rule to compute the gradient of the loss for every weight, and an optimiser (SGD, Adam) updates the weights. Repeat over many mini-batches and epochs.</p>"),
 ("Why do we need non-linear activation functions?", "<p>Without them, stacked linear layers collapse into one linear function, so the network could not learn complex patterns. ReLU is the common default (cheap, reduces vanishing gradients); GELU is used in transformers; sigmoid and softmax are used at outputs for probabilities.</p>"),
 ("What are vanishing and exploding gradients?", "<p>In deep networks, repeated multiplication makes gradients shrink towards zero (early layers stop learning) or grow huge (unstable training). Fixes: ReLU-family activations, careful initialisation (He, Xavier), batch or layer normalisation, residual connections, gradient clipping.</p>"),
 ("Name three ways to reduce overfitting in deep learning.", "<p>Dropout, weight decay (L2), data augmentation, early stopping on validation loss, more data, smaller models, and transfer learning from pre-trained models.</p>"),
 ("How does a CNN work and why is it good for images?", "<p>Convolution layers slide small learnable filters over the image, detecting local patterns (edges, textures, shapes) with shared weights, so far fewer parameters than dense layers. Pooling reduces resolution; deeper layers combine features hierarchically.</p>"),
 ("What problem do RNNs and LSTMs solve, and why were they replaced by transformers?", "<p>They process sequences step by step with a hidden state; LSTMs add gates to keep long-term information. But they are sequential (slow to train) and still struggle with very long dependencies. Transformers process all tokens in parallel with attention, scaling far better.</p>"),
 ("Explain self-attention.", "<p>Each token is projected into a query, key and value vector. Attention weights are softmax(Q·Kᵀ / √d), meaning how relevant every other token is to this one; the output is the weighted sum of values. Multi-head attention runs several such projections in parallel to capture different relationships. Positional encodings add word-order information.</p>"),
 ("Encoder-only vs decoder-only vs encoder-decoder transformers?", "<p>Encoder-only models (BERT style) read the whole input bidirectionally: good for classification and embeddings. Decoder-only models (GPT style) predict the next token: good for generation and chat. Encoder-decoder models (T5 style) map an input sequence to an output sequence: translation, summarisation.</p>"),
 ("What are tokens and embeddings?", "<p>Tokenisers split text into sub-word units (tokens) so rare words can be represented. Each token maps to a dense vector (embedding) learned during training, where similar meanings lie close together. Sentence embeddings represent whole texts and power semantic search.</p>"),
 ("How is a large language model trained?", "<p>Pre-training on huge text corpora to predict the next token (self-supervised), then instruction tuning on prompt-response examples, then alignment with human preferences (for example reinforcement learning from human feedback or direct preference optimisation) to make it helpful and safe.</p>"),
 ("What is prompt engineering? Give practical techniques.", "<p>Designing inputs to get reliable outputs: clear instructions and role; context and constraints; a few examples (few-shot); asking for step-by-step reasoning on complex tasks; specifying an output format such as JSON; breaking big tasks into smaller chained prompts.</p>"),
 ("What is retrieval-augmented generation (RAG) and why use it?", "<p>Retrieve relevant documents from a knowledge base (usually by embedding similarity in a vector index) and place them in the prompt so the model answers from that context. Benefits: up-to-date and private knowledge without retraining, fewer hallucinations, citations. Quality depends on chunking, retrieval quality and prompt instructions.</p>"),
 ("RAG vs fine-tuning: when do you use which?", "<p>Use RAG when the model needs facts that change or are private (policies, product documents). Use fine-tuning to change behaviour, style or format, or to teach a narrow task with many examples. They combine well. Parameter-efficient methods such as LoRA fine-tune small adapter weights cheaply.</p>"),
 ("What are hallucinations and how do you reduce them?", "<p>Confident but false outputs. Reduce with RAG grounding, instructions to answer only from context and say “I don't know”, citations, lower temperature, output validation, and human review for high-stakes use.</p>"),
 ("What do temperature and top-p control?", "<p>Sampling randomness. Low temperature (near 0) gives focused, deterministic output for factual tasks; higher values give more varied output for creative tasks. Top-p (nucleus) sampling restricts choices to the smallest set of tokens whose probabilities sum to p.</p>"),
 ("How do you evaluate an LLM application?", "<p>Build a test set of real questions with expected answers or criteria. Measure retrieval quality (did the right chunk appear?), answer correctness and faithfulness to sources, format compliance, latency and cost. Use human review plus automated checks (exact match, rubric grading by another model) and track scores across versions.</p>"),
 ("What is an AI agent?", "<p>An LLM that can plan and call tools (search, code execution, APIs, databases) in a loop to complete multi-step tasks. Key engineering concerns: well-defined tools, guardrails and permissions, limits on steps and cost, logging, and human approval for risky actions.</p>"),
 ("How do classic NLP tasks map to models today?", "<p>Text classification and sentiment: fine-tuned encoders or LLM prompting. Named entity recognition: token classification models. Summarisation and translation: encoder-decoder or decoder models. Semantic search: embedding models plus a vector index. TF-IDF with logistic regression remains a strong, cheap baseline.</p>"),
 ("What is transfer learning?", "<p>Reusing a model pre-trained on a large dataset and adapting it to your task with little data: fine-tune all or some layers, or train a small head on frozen features. It is the default approach for vision and NLP today.</p>"),
 ("What does responsible AI involve in practice?", "<p>Fairness testing across groups, privacy (minimise and protect personal data), transparency about limitations, security against prompt injection and data leakage, human oversight for high-impact decisions, and monitoring after deployment. Accenture publicly emphasises responsible AI, so expect this question.</p>"),
]),
("h", "Retrieval in 25 lines"),
("p", "The core of RAG is “find the most similar text”. This toy version uses bag-of-words vectors and cosine similarity; real systems use learned embeddings and a vector index, but the logic is the same. Tested output shown:"),
("verified", COSINE_CODE, COSINE_OUT),
("aase", "<p>In an ATE interview, connect every concept to something you built or would build: “I used RAG instead of fine-tuning because the policy documents change monthly.” Reasoned choices beat memorised definitions.</p>"),
]},
{
"part": P3,
"title": "Building prototypes: APIs, cloud and solution design",
"intro": "ATEs build prototypes and reusable assets for clients. That means turning a model into a working service, deploying it, and designing a solution that fits a client's needs. This chapter gives you the engineering layer and three worked designs.",
"topics": ["From notebook to service", "MLOps basics", "Cloud building blocks", "Design 1: document Q&A assistant", "Design 2: product recommender", "Design 3: support-ticket classifier"],
"blocks": [
("h", "From notebook to service"),
("p", "A model in a notebook is not a prototype. Wrap it in an API that others can call:"),
("code", API_CODE),
("list", [
 "Validate input (the Pydantic model above rejects malformed requests).",
 "Return a confidence score so the client can route low-confidence cases to humans.",
 "Package with a Dockerfile; pin library versions in requirements.txt.",
 "Add logging of inputs, outputs and latency (without storing sensitive data).",
]),
("h", "MLOps basics"),
("table", ["Practice", "What it means", "Typical tools"], [
 ["Version control", "Code, data and model versions tracked", "Git, data versioning tools, model registry"],
 ["Experiment tracking", "Parameters, metrics and artefacts per run", "Experiment trackers"],
 ["CI/CD", "Automated tests, builds and deployment", "Pipelines in the cloud or Git hosting"],
 ["Containerisation", "Same environment everywhere", "Docker, Kubernetes"],
 ["Monitoring", "Latency, errors, data drift, accuracy over time", "Cloud monitoring, dashboards"],
 ["Retraining", "Scheduled or drift-triggered model refresh", "Workflow orchestrators"],
]),
("h", "Cloud building blocks"),
("table", ["Need", "AWS", "Azure", "Google Cloud"], [
 ["Virtual machines", "EC2", "Virtual Machines", "Compute Engine"],
 ["Serverless functions", "Lambda", "Functions", "Cloud Functions / Cloud Run"],
 ["Object storage", "S3", "Blob Storage", "Cloud Storage"],
 ["Managed ML platform", "SageMaker", "Azure Machine Learning", "Vertex AI"],
 ["Hosted foundation models", "Bedrock", "Azure OpenAI / AI Foundry", "Vertex AI models"],
 ["Containers", "ECS / EKS", "AKS", "GKE"],
]),
("h", "How to answer any solution-design question"),
("steps", [
 ("Clarify", "Who are the users? What is the goal and the success metric? Data available? Scale, latency, privacy constraints?"),
 ("Simplest working version", "Sketch data flow end to end: input → processing/model → output → feedback."),
 ("Components", "Storage, model choice and why, API, user interface, authentication."),
 ("Scale and reliability", "Caching, batching, queues, auto-scaling, fallbacks when the model fails."),
 ("Evaluation and risks", "How you measure quality, monitor, handle bias, privacy and cost."),
]),
("h", "Design 1: document Q&A assistant for a client's employees"),
("list", [
 "<b>Ingestion:</b> pull documents from the client's repositories; extract text; split into ~500-token chunks with overlap; embed; store vectors with metadata (source, date, access group).",
 "<b>Query:</b> authenticate the user; embed the question; retrieve top chunks filtered by the user's access group; optionally re-rank; prompt the LLM to answer only from the chunks and cite them.",
 "<b>Quality:</b> evaluation set of 100 real questions; measure retrieval hit rate and answer faithfulness; collect thumbs-up/down feedback.",
 "<b>Risks:</b> data leakage across departments (enforce filters at retrieval), hallucination (citations, “I don't know”), cost (cache frequent questions, use a smaller model where possible).",
]),
("h", "Design 2: product recommender for an online store"),
("list", [
 "<b>Data:</b> views, carts, purchases, product attributes.",
 "<b>Candidate generation:</b> collaborative filtering or item embeddings to find a few hundred relevant items quickly; popular items for new users (cold start).",
 "<b>Ranking:</b> a gradient-boosting or neural model scores candidates using user, item and context features; business rules remove out-of-stock items.",
 "<b>Serving:</b> precompute candidates daily; rank in real time under 100 ms; cache results.",
 "<b>Evaluation:</b> offline precision@k and recall@k, then an A/B test on click-through and revenue.",
]),
("h", "Design 3: support-ticket classifier and router"),
("list", [
 "<b>Baseline:</b> TF-IDF + logistic regression trained on historical tickets and their assigned teams. Fast, cheap, explainable.",
 "<b>Upgrade:</b> a fine-tuned small transformer, or LLM zero-shot classification when labelled data is scarce.",
 "<b>Routing:</b> confident predictions go straight to the team; low-confidence ones go to a human triage queue.",
 "<b>Metrics:</b> macro-F1 across categories, share auto-routed, time to resolution.",
 "<b>Monitoring:</b> new ticket categories appear over time: watch confidence distribution and retrain monthly.",
]),
]},
{
"part": P3,
"title": "Portfolio projects that signal ATE level",
"intro": "For a role that builds prototypes and IP, a strong project is your most convincing evidence. One deep, deployed, measured project beats five tutorial copies. Pick one blueprint below and build it end to end during the 8-week plan.",
"topics": ["What makes a project ATE level", "Five project blueprints", "README template", "Presenting your project"],
"blocks": [
("h", "What makes a project ATE level"),
("table", ["Ordinary project", "ATE-level project"], [
 ["Follows a tutorial step by step", "Solves a problem you defined, with your own choices"],
 ["Runs only in a notebook", "Deployed behind an API or simple web app, with a demo link or video"],
 ["“Accuracy is 95%”", "Baseline vs final metrics on a proper test set, with error analysis"],
 ["No explanation of choices", "README explains why each choice was made and what you would do next"],
 ["One person can't explain parts of it", "You can explain every line and every trade-off"],
]),
("h", "Five project blueprints"),
("table", ["Project", "What you build", "Skills shown", "Measure"], [
 ["Campus document assistant", "RAG chatbot over college rules, syllabus and placement notices", "Embeddings, vector search, LLM prompting, evaluation", "Retrieval hit rate, answer accuracy on 50 test questions"],
 ["Resume–job matcher", "Ranks job descriptions for a resume and explains matched skills", "NLP, embeddings, ranking, explainability", "Precision@5 on a hand-labelled set"],
 ["Support-ticket router", "Classifies and routes complaint text with confidence-based fallback", "Text classification, API, monitoring", "Macro-F1, % auto-routed"],
 ["Defect detection in images", "CNN that detects defects in product photos (public dataset)", "Transfer learning, augmentation, deployment", "Recall on defective items, latency"],
 ["Meeting-notes summariser", "Speech-to-text plus summarisation with action items", "Pipelines, LLM prompting, structured output", "Human rating of summaries, time saved"],
]),
("h", "README template"),
("code", "# Project name — one-line value statement\n\n## Problem\nWho has this problem and why it matters.\n\n## Demo\nLink or GIF. How to run locally in three commands.\n\n## Approach\nData → model → API → UI, with a simple diagram.\nWhy these choices (and alternatives considered).\n\n## Results\n| Model | Metric | Latency |\n| Baseline | ... | ... |\n| Final    | ... | ... |\nError analysis: where it still fails.\n\n## Limitations and next steps\n\n## Tech stack"),
("h", "Presenting your project in the interview"),
("steps", [
 ("30-second pitch", "Problem, what you built, one result number."),
 ("Architecture", "Walk the data flow; draw it if a whiteboard or screen share is available."),
 ("One hard problem", "A specific obstacle and how you solved it; this is where depth shows."),
 ("Results and limits", "Metrics, what still fails, what you would do with more time."),
]),
("warn", "<p>Never present a project you cannot explain in depth. ATE panels dig into details; a borrowed project collapses under three follow-up questions and damages your credibility for every round.</p>"),
]},
]
