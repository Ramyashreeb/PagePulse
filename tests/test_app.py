import json
import os
import sys
sys.path.insert(0,os.path.abspath(os.path.join(os.path.dirname(__file__),"..")))
from app import app

def test_home():
    client = app.test_client()
    response = client.get("/")
    assert response.status_code == 200

def test_analyze_without_url():
    client = app.test_client()
    response = client.post(
        "/analyze",
        data=json.dumps({}),
        content_type="application/json"
    )
    assert response.status_code == 400