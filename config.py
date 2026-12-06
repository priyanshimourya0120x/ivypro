
import os
from dotenv import load_dotenv

load_dotenv()


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "ivypro-development-secret-key")

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "mysql+pymysql://root:admin123@127.0.0.1:3306/ivypro_db"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False
