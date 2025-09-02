import requests

BASE_URL = "http://localhost:3002"

# --- 1. Register a user ---
def register(username, password):
    url = f"{BASE_URL}/register"
    payload = {"username": username, "password": password}
    print("ok")
    r = requests.post(url, json=payload)
    print("Register:", r.json())
    return r.json()

# --- 2. Login ---
def login(username, password):
    url = f"{BASE_URL}/login"
    payload = {"username": username, "password": password}
    r = requests.post(url, json=payload)
    print("Login:", r.json())
    return r.json().get("token")

# --- 3. Update Profile ---
def update_profile(username, name, email, id, mobile):
    url = f"{BASE_URL}/profile"
    payload = {"username": username, "name": name, "email": email, "id": id, "mobile": mobile}
    r = requests.post(url, json=payload)
    print("Update Profile:", r.json())

# --- 4. Create Group ---
def create_group(groupname, grouppassword, ownername):
    url = f"{BASE_URL}/groups/creategroups"
    payload = {"groupname": groupname, "grouppassword": grouppassword, "ownername": ownername}
    r = requests.post(url, json=payload)
    print("Create Group:", r.json())

# --- 5. Add Member ---
def add_member(groupname, username):
    url = f"{BASE_URL}/groups/addMember"
    payload = {"groupname": groupname, "username": username}
    r = requests.post(url, json=payload)
    print("Add Member:", r.json())

# --- 6. Send Message ---
def send_message(groupname, sender, text):
    url = f"{BASE_URL}/groups/sendMessage"
    payload = {"groupname": groupname, "sender": sender, "text": text}
    r = requests.post(url, json=payload)
    print("Send Message:", r.json())
    return r.json().get("message", {}).get("_id")  # return message ID for deletion

# --- 7. Get Messages ---
def get_messages(groupname):
    url = f"{BASE_URL}/groups/{groupname}/messages"
    r = requests.get(url)
    print("Messages:", r.json())

# --- 8. Delete Message ---
def delete_message(message_id, username):
    url = f"{BASE_URL}/messages/{message_id}"
    payload = {"username": username}
    r = requests.delete(url, json=payload)
    print("Delete Message:", r.json())

# --- Run the test flow ---
if __name__ == "__main__":
    # Test users
    user1, pass1 = "alice1", "alice123"
    user2, pass2 = "bob1", "bob123"

    # Register users
    register(user1, pass1)
    register(user2, pass2)

    # Login users
    token1 = login(user1, pass1)
    token2 = login(user2, pass2)

    # Update profiles
    update_profile(user1, "Alice Doe", "alice@example.com", "ID001", "1234567890")
    update_profile(user2, "Bob Roe", "bob@example.com", "ID002", "9876543210")

    # Create group
    create_group("group555", "grouppass", user1)

    # Add member
    add_member("group555", user2)

    # Send messages
    msg_id1 = send_message("group555", user1, "Hello from Alice!")
    msg_id2 = send_message("group555", user2, "Hi Alice, this is Bob!")

    # Get all messages
    get_messages("group555")

    # Delete Alice's message
    if msg_id1:
        delete_message(msg_id1, user1)

    # Get all messages again
    get_messages("group555")
