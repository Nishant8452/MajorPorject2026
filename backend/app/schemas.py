from pydantic import BaseModel
from datetime import datetime


class UserCreate(BaseModel):
    name: str
    email: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    created_at: datetime

    model_config = {"from_attributes": True}


class DocumentResponse(BaseModel):
    id: int
    user_id: int
    filename: str
    file_path: str
    uploaded_at: datetime

    model_config = {"from_attributes": True}


class DocumentUploadResponse(BaseModel):
    document_id: int
    chunks_created: int
    embeddings_created: int


class SearchRequest(BaseModel):
    query: str


class SearchResponse(BaseModel):
    matches: list[str]


class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    answer: str


class NotesRequest(BaseModel):
    topic: str


class NotesResponse(BaseModel):
    notes: list[str]


class QuizQuestion(BaseModel):
    question: str
    options: list[str]
    answer: str


class QuizRequest(BaseModel):
    topic: str


class QuizResponse(BaseModel):
    questions: list[QuizQuestion]


class VideoRequest(BaseModel):
    topic: str


class VideoResponse(BaseModel):
    videoId: str
    title: str
    channel: str

class ModulesRequest(BaseModel):
    document_id: int

class ModuleTopic(BaseModel):
    title: str
    video: VideoResponse | None = None
    notes: str
    quiz: list[QuizQuestion]

class ModulesResponse(BaseModel):
    modules: list[ModuleTopic]

class ProgressRequest(BaseModel):
    user_id: int
    module_topic: str
    score: int
    total_questions: int
    time_taken: int

class ProgressResponse(BaseModel):
    message: str

class AnalyticsResponse(BaseModel):
    user_id: int
    total_quizzes: int
    average_score: float
    modules_completed: int
    total_time_spent: int

class PredictionResponse(BaseModel):
    predicted_score: float
    weak_topics: list[str]
    recommended_module: str | None = None
