import mysql.connector

def get_db_connection():
    return mysql.connector.connect(
        host="mysql",       # will match docker-compose service name
        user="root",
        password="rootpassword",
        database="weather_journal"
    )
