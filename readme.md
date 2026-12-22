# SecurePass

A password generator built with Python, Flask, HTML, CSS and JavaScript.

SecurePass is a simple website that helps users generate random passwords based on their preferences. I built this project to learn how Python and Flask work together with HTML, CSS and JavaScript.

## Screenshots

![Home page](screenshots/home.png)
![Generated password](screenshots/generated.png)
![Error message](screenshots/error.png)

## Features

- Generates random passwords from 4 to 64 characters
- Choose uppercase, lowercase, numbers and symbols
- Guarantees at least one character of each selected type
- One-click copy to clipboard
- Strength meter based on entropy (bits)
- Input validation on the server

## Tech Stack

- Python 3 and Flask (backend)
- HTML, CSS and JavaScript (frontend)

## How It Works

The user selects the password length and chooses what to include, such as uppercase letters, lowercase letters, numbers and symbols. When the user clicks the generate button, these options are sent to Flask through JavaScript. Flask checks the inputs and creates a random password using Python's "secrets" module. The password is then sent back to the webpage and displayed to the user.

## Setup

1. Clone the repository:
   ```
   git clone https://github.com/amalr11/SecurePass.git
   cd SecurePass
   ```
2. Create and activate a virtual environment:
   ```
   python -m venv venv
   venv\Scripts\activate
   ```
3. Install the dependencies:
   ```
   pip install -r requirements.txt
   ```
4. Run the app:
   ```
   python app.py
   ```
5. Open http://127.0.0.1:5000 in your browser.

## Security Notes

- Passwords are generated with Python's `secrets` module, not `random`.
- Generated passwords are never stored or logged.
- The server validates all input, because requests can be sent without the page.

## Author

AMAL R - https://github.com/amalr11