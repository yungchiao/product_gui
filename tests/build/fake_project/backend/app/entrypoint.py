from datetime import datetime
from flask import Flask, render_template, redirect


app = Flask(__name__, static_folder='static', static_url_path='')

"""
TODO:

1. API
2. Web application serving ==> ok. COPY frontend<Vue> build to `static` dir of this backend project
3. we app can call API

"""

@app.route("/home")
def home():
    return 'home'

@app.route("/")
def index():
    return redirect("/index.html", 302)

@app.route("/username")
def user_name():
    return f"username1"


