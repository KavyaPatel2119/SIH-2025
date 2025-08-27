from flask import Flask, render_template, request
import mysql.connector
import os 
import dotenv

dotenv.load_dotenv()

app = Flask(__name__)

# ✅ Configure DB connection
db = mysql.connector.connect(
    host="localhost",
    user="root",         # change if needed
    password=os.getenv("DB_PASSWORD"),  # change if needed
    database="sih_db"
)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit', methods=['POST'])
def submit():
    try:
        data = request.get_json()   # ✅ Get JSON from fetch()
        
        name = data.get('name')
        personal_email = data.get('personalEmail')
        ku_id = data.get('kuId')
        enrollment_id = data.get('enrollmentId')
        uni_email = data.get('uniEmail')
        class_name = data.get('className')
        branch = data.get('branch')
        year_sem = data.get('yearSem')
        contact = data.get('contact')

        cursor = db.cursor()
        sql = """INSERT INTO students 
                 (name, personal_email, ku_id, enrollment_id, university_email, class, branch, year_sem, contact) 
                 VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s)"""
        cursor.execute(sql, (name, personal_email, ku_id, enrollment_id, uni_email, class_name, branch, year_sem, contact))
        db.commit()
        cursor.close()

        return "✅ Data inserted successfully!"
    
    except Exception as e:
        return f"❌ Error: {str(e)}"

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000, debug=True)
