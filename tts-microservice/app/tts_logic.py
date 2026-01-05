import os
import time
import asyncio
import tempfile
from pathlib import Path
from app.utils import aenumerate, slugify, synthesize_and_save, merge_audio_chunks, upload_to_r2
from google import genai
from google.genai import types
from dotenv import load_dotenv
import shutil

load_dotenv()
# client = genai.Client() # Initialize inside function


async def generate_chunked_lecture(topic, max_chunks):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not set. Please configure it in the settings.")
        
    client = genai.Client(api_key=api_key)
    
    system_instruction = f"""
    You are a storytelling teacher. Explain the topic: '{topic}' to a curious student. Use analogies, examples, and keep it interesting. 
    Keep the listener engaged. You are the only speaker in this conversation. Do not ask questions or wait for responses.
    Be kind and helpful and also start from the basics and go to advanced topics. Use simple language and avoid jargon.

    Important Points: 
    - Explain the topic '{topic}' so all the chunks should be coherent and connected.
    - Make it around 700 words.
    - Do not use any markdown formatting or code blocks. Just plain text.
    - Keep each chunk concise and maintain a natural flow.
    - Each chunk should build on the previous one, creating a cohesive lecture.
    
    Start with an engaging introduction and then dive into the details.
    
    Like: "Hi there! Today, we're going to explore the fascinating world of {topic}. Let's start with the basics and gradually uncover the complexities of this topic. Are you ready? Let's go!" 
    """

    context = ""
    for i in range(max_chunks):
        prompt = f"{context}\n\nContinue the lecture. Part {i+1}:"
        
        response = client.models.generate_content(
            model="gemini-2.5-flash-lite",
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                thinking_config=types.ThinkingConfig(thinking_budget=0)  # Disable thinking for faster responses
            ),
            contents=prompt
        )
        
        chunk = response.text if response.text else ""
        context += f"\n\n{chunk}"
        yield chunk


async def generate_tts_and_upload(userId, topic, max_chunks):
    safe_topic = slugify(topic)
    timestamp = int(time.time())
    output_dir = tempfile.mkdtemp()
    audio_files = []
    full_text = ""

    try:
        async for i, chunk in aenumerate(generate_chunked_lecture(topic, max_chunks)):
            out_path = os.path.join(output_dir, f"chunk_{i+1}.mp3")
            await synthesize_and_save(chunk, out_path)
            audio_files.append(out_path)
            full_text += f"\n\n=== Part {i+1} ===\n{chunk}"

        final_audio_path = os.path.join(output_dir, "final.mp3")
        merge_audio_chunks(audio_files, final_audio_path)

        # Folder-based R2 structure using userId
        audio_filename = f"{userId}/{safe_topic}-{timestamp}.mp3"
        text_filename = f"{userId}/{safe_topic}-{timestamp}.txt"

        # audio_url = upload_to_r2(final_audio_path, audio_filename)

        # For local simulation and testing - save files locally
        local_output_dir = os.path.join(os.getcwd(), "local_uploads", userId)
        os.makedirs(local_output_dir, exist_ok=True)
        
        # Save audio file locally for simulation
        local_audio_path = os.path.join(local_output_dir, f"{safe_topic}-{timestamp}.mp3")
        shutil.copy2(final_audio_path, local_audio_path)
        
        # Save full speech text to file and upload
        text_path = os.path.join(output_dir, "speech.txt")
        with open(text_path, "w", encoding="utf-8") as f:
            f.write(full_text.strip())

        # text_url = upload_to_r2(text_path, text_filename)
        
        # Save text file locally for simulation
        local_text_path = os.path.join(local_output_dir, f"{safe_topic}-{timestamp}.txt")
        shutil.copy2(text_path, local_text_path)

        # Use local paths for simulation, uncomment R2 upload for production
        # audio_url = os.path.abspath(local_audio_path)  # Local simulation
        # text_url = os.path.abspath(local_text_path)    # Local simulation
        
        # Return relative paths for Docker/Static serving
        audio_url = f"/static/{userId}/{safe_topic}-{timestamp}.mp3"
        text_url = f"/static/{userId}/{safe_topic}-{timestamp}.txt"
        
        # audio_url = upload_to_r2(final_audio_path, audio_filename)  # Production R2 upload
        # text_url = upload_to_r2(text_path, text_filename)           # Production R2 upload

        # add timeout of 1min
        # Simulated async tasks (instead of real upload)
        # async def fake_upload(n):
        #     await asyncio.sleep(70)  # simulate long upload
        #     return f"file_{n}_uploaded"

        # upload_tasks = [fake_upload(i) for i in range(3)]

        # try:
        #     # ⏳ Apply 1-minute timeout here
        #     results = await asyncio.wait_for(
        #         asyncio.gather(*upload_tasks),
        #         timeout=30
        #     )
        #     print("✅ Upload completed:", results)
        # except asyncio.TimeoutError:
        #     print("⏰ Upload timed out after 30 seconds")

        return {
            "audio_url": audio_url,
            "text_url": text_url
            # "audio_url": "https://file-examples.com/wp-content/storage/2017/11/file_example_MP3_700KB.mp3",
            # "text_url": "https://sample-files.com/downloads/documents/txt/simple.txt"

        }

    finally:
        shutil.rmtree(output_dir)
        print("🧹 Temporary files cleaned up.")
