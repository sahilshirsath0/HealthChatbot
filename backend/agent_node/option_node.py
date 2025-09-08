def option_node(state: dict) -> dict:
    """
    Handles when an option is selected.
    """
    print("called atelats")
    option = state.get("option", "")

    if option == "progress":
        state["message"] = "📈 Here’s your progress report."
    elif option == "concerns":
        state["message"] = "💬 Please tell me more about your concerns."
    elif option == "appointments":
        state["message"] = "📅 Let's check your appointments."
    else:
        state["message"] = "⚠️ Unknown option selected."

    return state
