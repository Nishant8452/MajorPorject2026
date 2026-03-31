# AI Learning Platform — Backend API

Frontend integration reference for all available API endpoints.

---

## Base URL

```
http://localhost:8000
```

---

## 1. Upload PDF

**`POST /upload`**

Uploads a PDF document, parses text, creates chunks, and stores embeddings.

**Form Data:**
| Field    | Type   | Description        |
|----------|--------|--------------------|
| file     | File   | PDF file to upload |
| user_id  | int    | ID of the user     |

**Response:**
```json
{
  "document_id": 1,
  "chunks_created": 12,
  "embeddings_created": 12
}
```

**Frontend Usage:**  
Upload page → call `/upload` with `FormData` → store `document_id` in state.

---

## 2. Generate Modules

**`POST /modules`**

Generates a list of learning modules from an uploaded document.  
Each module contains a tutorial video, revision notes, and a quiz.

**Request Body:**
```json
{
  "document_id": 1
}
```

**Response:**
```json
{
  "modules": [
    {
      "topic": "Binary Search",
      "video": {
        "videoId": "abc123",
        "title": "Binary Search - Tutorial",
        "channel": "CS Dojo"
      },
      "notes": [
        "Binary search works on sorted arrays",
        "Time complexity: O(log n)"
      ],
      "quiz": [
        {
          "question": "What is the time complexity of binary search?",
          "options": ["O(n)", "O(log n)", "O(n²)", "O(1)"],
          "answer": "O(log n)"
        }
      ]
    }
  ]
}
```

**Frontend Usage:**  
Dashboard page → fetch modules after upload → render topic cards with video, notes, and quiz sections.

---

## 3. AI Chat Assistant

**`POST /chat`**

Answers any question using context from uploaded documents (RAG-based).

**Request Body:**
```json
{
  "question": "Explain binary search"
}
```

**Response:**
```json
{
  "answer": "Binary search is an efficient algorithm for finding a target value in a sorted array..."
}
```

**Frontend Usage:**  
Right-side chat panel → user types question → display `answer` in chat bubble.

---

## 4. Notes Generation

**`POST /notes`**

Generates bullet-pointed revision notes for any topic.

**Request Body:**
```json
{
  "topic": "binary search"
}
```

**Response:**
```json
{
  "notes": [
    "Requires a sorted array as input",
    "Divides the search space in half each iteration",
    "Time complexity: O(log n), Space complexity: O(1)"
  ]
}
```

**Frontend Usage:**  
Notes tab inside module view → fetch on demand by topic.

---

## 5. Quiz Generation

**`POST /quiz`**

Generates a 5-question MCQ quiz for any topic.

**Request Body:**
```json
{
  "topic": "binary search"
}
```

**Response:**
```json
{
  "questions": [
    {
      "question": "What precondition must binary search satisfy?",
      "options": ["Array is sorted", "Array is unsorted", "Array is empty", "Array has duplicates"],
      "answer": "Array is sorted"
    }
  ]
}
```

**Frontend Usage:**  
Quiz tab → render each question with radio buttons → compare selected to `answer` field.

---

## 6. YouTube Video Recommendation

**`POST /video`**

Returns a relevant YouTube tutorial video for a topic.

**Request Body:**
```json
{
  "topic": "binary search"
}
```

**Response:**
```json
{
  "videoId": "P3YID7pr254",
  "title": "Binary Search Algorithm - CS50",
  "channel": "CS50"
}
```

**Frontend Usage:**  
Embed the video using:
```
https://www.youtube.com/embed/{videoId}
```

---

## 7. Save Quiz Progress

**`POST /progress`**

Saves a student's quiz performance result to the database.

**Request Body:**
```json
{
  "user_id": 1,
  "module_topic": "Binary Search",
  "score": 4,
  "total_questions": 5,
  "time_taken": 120
}
```

> `time_taken` is in **seconds**.

**Response:**
```json
{
  "message": "Progress saved"
}
```

**Frontend Usage:**  
After quiz submission → POST score data → confirm save to user.

---

## 8. Analytics Dashboard

**`GET /analytics/{user_id}`**

Returns aggregated learning statistics for a user.

**Response:**
```json
{
  "user_id": 1,
  "total_quizzes": 5,
  "average_score": 78.4,
  "modules_completed": 3,
  "total_time_spent": 950
}
```

> `average_score` is a percentage 0–100.  
> `total_time_spent` is in seconds.

**Frontend Usage:**  
Analytics/Dashboard page → display stat cards.

---

## 9. Performance Prediction

**`GET /predict/{user_id}`**

Predicts student performance and identifies weak learning areas.

**Response:**
```json
{
  "predicted_score": 72.0,
  "weak_topics": [
    "Dynamic Programming",
    "Graphs"
  ],
  "recommended_module": "Dynamic Programming"
}
```

**Frontend Usage:**  
Prediction section → display predicted score gauge → list weak topics with a CTA to revisit the recommended module.

---

## 10. Dev Reset (Development Only)

**`POST /dev/reset`**

Clears all test data and resets the database to a clean state with a single default user.

**Response:**
```json
{
  "message": "System reset successful"
}
```

> ⚠️ **Do not expose this endpoint in production.**

---

## Default Test User

When running the reset endpoint or starting fresh, a single seed user is created:

| Field | Value             |
|-------|-------------------|
| id    | 1                 |
| name  | Test User         |
| email | test@example.com  |

Use `user_id: 1` in all frontend API calls during development.

---

## Recommended Frontend Flow

```
Login / Register
       ↓
  Upload PDF  ──── POST /upload ────→ receive document_id
       ↓
Generate Modules ── POST /modules ──→ list of topic modules
       ↓
  Study Module
  ├── Watch Video   (embed YouTube videoId)
  ├── Read Notes    (POST /notes if on-demand)
  └── Take Quiz     (POST /quiz if on-demand)
       ↓
  Submit Quiz ─── POST /progress ──→ save score
       ↓
View Analytics ── GET /analytics/1 ──→ dashboard stats
       ↓
View Prediction ─ GET /predict/1 ───→ weak topics + recommendation
       ↓
 [Revisit weak module] ──────────────────────────┘
```

---

## CORS

CORS is enabled for all origins (`*`) during development.  
No `Authorization` headers are required for any current endpoint.

---

## Error Responses

All endpoints return standard HTTP error codes:

| Code | Meaning              |
|------|----------------------|
| 404  | Resource not found   |
| 422  | Validation error     |
| 500  | Internal server error|
