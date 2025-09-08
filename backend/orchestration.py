from langgraph.graph import StateGraph, END
from agent_node.greeter import greeter
from agent_node.query_node import query_node
from agent_node.option_node import option_node

# Define a minimal state
class State(dict):
    message: str = ""
    pass

# Create the graph
workflow = StateGraph(State)

# Router logic
def router(state: dict) -> str:
    """
    Route based on whether 'option' is provided in state.
    """
    if "option" in state and state["option"]:
        return "option_node"
    return "query_node"


# Add greeter node
workflow.add_node("greeter", greeter)
workflow.add_node("query_node", query_node)




# Connect edges
workflow.set_entry_point("greeter")   # start → greeter
workflow.add_edge("greeter", END)

print(State["message"])     # greeter → end

# Compile the flow
app_flow = workflow.compile()
