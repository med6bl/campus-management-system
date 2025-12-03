import requests
import json

def test_chatbot():
    print("Testing Chatbot...")
    url = "http://localhost:8002/api/translate/"
    payload = {"text": "hello", "target": "french"}
    try:
        response = requests.post(url, json=payload)
        print(f"Chatbot Status: {response.status_code}")
        print(f"Chatbot Response: {response.text}")
    except Exception as e:
        print(f"Chatbot Error: {e}")

def test_enrollment():
    print("\nTesting Enrollment...")
    # First get a student and course to use
    try:
        # We need to manually insert or assume IDs exist. 
        # Let's try to enroll student 1 into course 1
        url = "http://localhost:8000/api/courses/enroll/"
        payload = {"student_id": 1, "course_id": 1}
        response = requests.post(url, json=payload)
        print(f"Enrollment Status: {response.status_code}")
        print(f"Enrollment Response: {response.text}")
    except Exception as e:
        print(f"Enrollment Error: {e}")

if __name__ == "__main__":
    test_chatbot()
    test_enrollment()
