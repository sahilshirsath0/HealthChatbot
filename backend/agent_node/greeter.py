import random

# Some greeting variations
GREETINGS = [
    "👋 Hello! How can I help you today?",
    "🙌 Hi there! What can I do for you?",
    "😊 Hey! Need any assistance?",
    "🤝 Welcome! How may I assist you?",
    "🌟 Hello friend! What brings you here today?",
]

def random_greeting() -> str:
    """Select a random greeting from the list."""
    return random.choice(GREETINGS)

def greeter(state: dict) -> dict:
    """
    Greeter node: picks a random greeting
    and updates the workflow state.
    """
    state["message"] = random_greeting()
    return state
