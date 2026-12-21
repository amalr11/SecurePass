from flask import Flask
app= Flask(__name__)
@app.route("/")
def home():
    return "Hello , SecurePass!"

@app.route("/about")
def about():
    return "SecurePass is a Password Generator"

if __name__=="__main__":
    app.run(debug=True)