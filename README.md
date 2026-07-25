# 🚀 PagePulse

## Project Description
PagePulse is a Flask-based web application that analyzes a website and provides useful information about its performance and SEO. Users can enter a website URL and receive details such as HTTP status, response time, page title, meta description, H1 tag count, missing image ALT attributes, and word count.

---

## Features

- 🌐 Analyze any website URL
- 📊 Display HTTP Status Code
- ⚡ Measure Response Time
- 📝 Show Page Title
- 🔍 Extract Meta Description
- 📑 Count H1 Tags
- 🖼️ Count Images Missing ALT Attributes
- 📚 Display Total Word Count
- 🎨 Responsive User Interface
- ✅ Unit Tests using Pytest

---

## Technologies Used

- Python 3
- Flask
- Requests
- BeautifulSoup4
- HTML5
- CSS3
- JavaScript
- Pytest

---

## Project Structure

```
PagePulse/
│
├── app.py
├── requirements.txt
├── README.md
├── Procfile
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
├── tests/
│   └── test_app.py
│
└── venv/
```

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/PagePulse.git
```

2. Open the project folder:

```bash
cd PagePulse
```

3. Create a virtual environment:

```bash
python -m venv venv
```

4. Activate the virtual environment:

**Windows**

```bash
venv\Scripts\activate
```

5. Install dependencies:

```bash
pip install -r requirements.txt
```

---

## Running the Application

Start the Flask server:

```bash
python app.py
```

Open your browser and visit:

```
http://127.0.0.1:5000
```

Enter a website URL and click **Analyze**.

---

## Running Tests

```bash
pytest
```

Expected output:

```
2 passed
```

---

## Screenshots

You can add screenshots of:
- Home Page
- Website Analysis Results

---

## Author

**Ramya Shree B**

Software Development Engineering (Web) Internship Project