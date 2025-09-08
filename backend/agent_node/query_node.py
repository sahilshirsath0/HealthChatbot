def query_node(state: dict) -> dict:
    """
    Handles normal user queries (when no option is selected).
    """
    user_input = state.get("user_input", "")
    state["message"] = f"🤖 You asked: {user_input}. Let me help with that."
    return state
