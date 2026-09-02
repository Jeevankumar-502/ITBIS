from pymongo import MongoClient
from app.config import MONGO_URL, MONGO_DB

client = MongoClient(MONGO_URL, serverSelectionTimeoutMS=3000)
mongo_db = client[MONGO_DB]
activity_logs = mongo_db["activity_logs"]

def init_mongo():
    client.admin.command("ping")
    activity_logs.create_index([("employee_id", 1), ("timestamp", -1)])
