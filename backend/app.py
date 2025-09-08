from flask import Flask, request, jsonify
from flask_cors import CORS
from orchestration import app_flow   # import compiled LangGraph flow

app = Flask(__name__)
CORS(app)

@app.route('/chat', methods=['POST'])
def chat():
    # Run LangGraph flow with an initial empty state
    final_state = app_flow.invoke({}) or {}

    return jsonify(response=final_state.get("message", "No response")), 200


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
