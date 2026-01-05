import os
import re
import boto3
from pydub import AudioSegment
import edge_tts
from dotenv import load_dotenv

load_dotenv()

def slugify(text):
    return re.sub(r'\W+', '_', text)

async def aenumerate(aiterable):
    i = 0
    async for item in aiterable:
        yield i, item
        i += 1

async def synthesize_and_save(text, output_path):
    communicate = edge_tts.Communicate(text, voice="en-IN-PrabhatNeural")
    with open(output_path, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])

def merge_audio_chunks(audio_files, output_file):
    merged = AudioSegment.empty()
    for af in audio_files:
        merged += AudioSegment.from_file(af, format="mp3")
    merged.export(output_file, format="mp3")

def upload_to_r2(local_file_path, object_name):
    s3 = boto3.client(
        "s3",
        endpoint_url=os.getenv("R2_ENDPOINT"),
        aws_access_key_id=os.getenv("R2_ACCESS_KEY_ID"),
        aws_secret_access_key=os.getenv("R2_SECRET_ACCESS_KEY"),
    )

    bucket = os.getenv("R2_BUCKET_NAME")
    s3.upload_file(local_file_path, bucket, object_name, ExtraArgs={"ContentType": "audio/mpeg"})

    return f"{os.getenv('R2_PUBLIC_URL')}/{object_name}"
