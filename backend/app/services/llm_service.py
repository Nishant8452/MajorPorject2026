import os
import google.generativeai as genai
from typing import List
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Load GEMINI_API_KEY from environment
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    # In a production environment, you might want to raise an error
    # For development, we'll just print a warning
    print("WARNING: GEMINI_API_KEY not found in environment variables.")

# Initialize Gemini
genai.configure(api_key=GEMINI_API_KEY)

# Use model: gemini-2.5-flash
model = genai.GenerativeModel('gemini-2.5-flash')


def generate_full_modules(context: str) -> dict:
    """
    Generate topics, notes, and a quiz in a single Gemini call to save quota and latency.
    """
    import json
    import re
    prompt = f"""
You are an AI tutor.

Based on the following study material, generate structured learning modules.

Return JSON ONLY in this format:

{{
  "modules": [
    {{
      "title": "Topic Name",
      "notes": "Clear explanation",
      "quiz": [
        {{
          "question": "Question text",
          "options": ["A. First Option", "B. Second Option", "C. Third Option", "D. Fourth Option"],
          "answer": "A"
        }}
      ]
    }}
  ]
}}

Rules:
- Generate 3 to 5 modules
- Notes should be simple and clean
- Quiz must have 3 questions per module
- The "answer" field for quizzes MUST ONLY be the exact single letter of the correct option: "A", "B", "C", or "D".
- Return ONLY valid JSON. Do NOT include markdown, explanation, or code blocks.

Content:
{context}
"""

    try:
        response = model.generate_content(prompt)
        raw = response.text
        
        print("RAW GEMINI RESPONSE:", raw)
        
        # Extract JSON using regex
        match = re.search(r"\{.*\}", raw, re.DOTALL)
        
        if not match:
            print("❌ No JSON found in response")
            raise Exception("Invalid Gemini response")
            
        clean_json = match.group(0)
        
        print("CLEAN JSON:", clean_json)
        
        data = json.loads(clean_json)
        modules = data.get("modules", [])
        
        if not modules:
            raise Exception("Modules array is empty")
            
        # Defense: Force answers into A/B/C/D format just in case the LLM spits out the full text
        for mod in modules:
            for q in mod.get("quiz", []):
                ans = str(q.get("answer", "")).strip()
                opts = q.get("options", [])
                
                # If answer isn't A/B/C/D and seems like a full sentence/option
                if ans not in ["A", "B", "C", "D"] and isinstance(opts, list):
                    # Try to map the full text of the answer back to the index (A -> 0, B -> 1, etc)
                    # We look for the answer matching the option string, or optionally starting with it.
                    for idx, option_text in enumerate(opts):
                        if ans.lower() in str(option_text).lower():
                            q["answer"] = chr(65 + idx) # 0 -> A, 1 -> B, etc
                            break
                    
                    # If it's still not coerced AND starts with a definitive letter A. / B) etc.
                    if len(ans) >= 1 and ans[0].upper() in ["A", "B", "C", "D"]:
                        q["answer"] = ans[0].upper()
                        
                elif ans and len(ans) == 1 and ans.upper() in ["A", "B", "C", "D"]:
                    q["answer"] = ans.upper()
                    
        return {"modules": modules}

    except Exception as e:
        print("❌ PARSE ERROR:", str(e))
        return {
            "modules": [
                {
                    "title": "Fallback Module",
                    "notes": "Could not generate content. Try again later.",
                    "quiz": []
                }
            ]
        }

def generate_answer(question: str, context_chunks: List[str]) -> str:
    """
    Generate an answer using Gemini based on retrieved contexts and the user's question.
    """
    # Combine chunks into context string
    context_text = "\n\n".join(context_chunks)
    
    # Build prompt
    prompt = f"""
Context:
{context_text}

Question:
{question}

Answer clearly using the provided context.
"""
    
    try:
        # Send prompt to Gemini
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print("❌ ERROR:", str(e))
        return "Sorry, I encountered an error while generating the answer."

def generate_notes(topic: str, context_chunks: List[str]) -> List[str]:
    """
    Generate quick revision notes based on the provided context.
    """
    context_text = "\n\n".join(context_chunks)
    
    prompt = f"""
Create concise study notes for the topic "{topic}" from the following content.

Content:
{context_text}

Return bullet point notes suitable for quick revision. 
Format: Return exactly one bullet point per line, starting with "- ".
"""
    
    try:
        response = model.generate_content(prompt)
        # Parse the response text into a list of strings
        notes_lines = response.text.strip().split("\n")
        # Clean up lines to ensure they look like bullet points or just text
        cleaned_notes = [line.strip("- ").strip() for line in notes_lines if line.strip()]
        return cleaned_notes
    except Exception as e:
        print("❌ ERROR:", str(e))
        return ["Error: Could not generate notes at this time."]

def generate_quiz(topic: str, context_chunks: List[str]) -> List[dict]:
    """
    Generate a 5-question MCQ quiz based on retrieval context.
    """
    import json
    context_text = "\n\n".join(context_chunks)
    
    prompt = f"""
Generate a quiz with 5 multiple-choice questions from the following study material for the topic "{topic}".

Material:
{context_text}

Return the output in EXACTLY this JSON format:
{{
 "questions": [
  {{
   "question": "...",
   "options": ["Option A", "Option B", "Option C", "Option D"],
   "answer": "Correct Option Text"
  }}
 ]
}}
"""
    
    try:
        # Using Gemini 1.5/2.5 often supports response_mime_type but we'll manually clean if needed
        response = model.generate_content(prompt)
        text = response.text.strip()
        
        # Simple cleaning of markdown blocks if Gemini returns them
        if text.startswith("```json"):
            text = text.replace("```json", "").replace("```", "").strip()
        elif text.startswith("```"):
            text = text.replace("```", "").strip()
            
        quiz_data = json.loads(text)
        return quiz_data.get("questions", [])
    except Exception as e:
        print("❌ ERROR:", str(e))
        return []

def extract_topics(context_chunks: List[str]) -> List[str]:
    """
    Extract the main learning topics from the provided chunks.
    """
    import json
    import re
    context = " ".join(context_chunks[:20])
    
    prompt = f"""
Extract the main learning topics from the following study material.

Material:
{context}

Return the output in EXACTLY this JSON format:
{{
 "topics": ["Topic 1", "Topic 2", ...]
}}
"""
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        
        if text.startswith("```json"):
            text = text.replace("```json", "").replace("```", "").strip()
        elif text.startswith("```"):
            text = text.replace("```", "").strip()
            
        try:
            data = json.loads(text)
            return data.get("topics", [])
        except json.JSONDecodeError:
            print("Warning: JSON decode failed for topics, falling back to simple extraction using headings.")
            fallback_topics = []
            for line in context.split('\n'):
                if line.strip().startswith('#'):
                    heading = line.strip(' #*-')
                    if heading and heading not in fallback_topics:
                        fallback_topics.append(heading)
            return fallback_topics[:5] if fallback_topics else ["Main Concept"]
            
    except Exception as e:
        print("❌ ERROR:", str(e))
        return []
