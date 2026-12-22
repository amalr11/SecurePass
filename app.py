from flask import Flask,request,jsonify,render_template
from passwords import generate_password
app= Flask(__name__)
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/about")
def about():
    return "SecurePass is a Password Generator"

@app.route("/generate")
def generate():
    try:
        length = int(request.args.get("length", 12))
    except ValueError:
        return jsonify({"error": "Length must be a number"}), 400

    use_upper = request.args.get("upper", "true") == "true"
    use_lower = request.args.get("lower", "true") == "true"
    use_digits = request.args.get("digits", "true") == "true"
    use_symbols = request.args.get("symbols", "true") == "true"

    if length < 4 or length > 64:
        return jsonify({"error": "Length must be between 4 and 64"}), 400

    try:
        password = generate_password(length, use_upper, use_lower, use_digits, use_symbols)
    except ValueError as e:
        return jsonify({"error": str(e)}), 400

    return jsonify({"password": password})

if __name__=="__main__":
    app.run(debug=True)