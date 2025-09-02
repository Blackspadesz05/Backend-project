const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const connectDB = require("./db");
const User = require("./models/user");
const Profile= require("./models/profile");
const Group = require("./models/groups");
const Messages= require("./models/messages");

const app = express();
app.use(express.json());

// Connect DB
connectDB();

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check if user exists
    let user = await User.findOne({ username });
    if (user) return res.status(400).json({ msg: "User already exists" });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    // Save user
    user = new User({ username, password: hash });
    await user.save();

    profile= new Profile({username});
    await profile.save();

    res.json({ msg: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    // Create token
    const token = jwt.sign({ id: user._id }, "mysecretkey", { expiresIn: "1h" });

    res.json({ msg: " Login successful", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//update profile
app.post("/profile", async (req, res) => {
  try {
    const { username, name,email,id , mobile } = req.body;
    let prev ={username:username};
    let neww={$set:{name:name,email:email,id:id,mobile:mobile}};
    Profile.updateOne(prev,neww);
    res.json({ msg: " update successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//create group
app.post("/groups/creategroups", async (req, res) => {
  try {
    const {groupname, grouppassword,ownername} = req.body;
    const group = await Group.findOne({ groupname });
    if (group) return res.status(400).json({ msg: "group already exists" });

    const group2 = new Group({ groupname, grouppassword,ownername ,members:[ownername]});
    await group2.save();

    res.json({ msg: " group made successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//add members
app.post("/groups/addMember", async (req, res) => {
  try {
    const { groupname, username } = req.body;

    // Find group
    const group = await Group.findOne({ groupname });
    if (!group) return res.status(404).json({ msg: "Group not found" });

    // Check if already a member
    if (group.members.includes(username)) {
      return res.status(400).json({ msg: "User already in group" });
    }

    // Add member
    group.members.push(username);
    await group.save();

    res.json({ msg: "Member added successfully", members: group.members });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// chatting
app.post("/groups/sendMessage", async (req, res) => {
  try {
    const { groupname, sender, text } = req.body;

    // Check if group exists
    const group = await Group.findOne({ groupname });
    if (!group) return res.status(404).json({ msg: "Group not found" });

    // Check if sender is a member
    if (!group.members.includes(sender)) {
      return res.status(403).json({ msg: "User is not a member of this group" });
    }

    // Save message
    const message = new Messages({ groupname, sender, text });
    await message.save();

    res.json({ msg: "Message sent", message });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
 // check all the messages

 app.get("/groups/:groupname/messages", async (req, res) => {
  try {
    const { groupname } = req.params;
    const messages = await Messages.find({ groupname }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// delete

app.delete("/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { username } = req.body;

    const message = await Messages.findById(id);
    if (!message) return res.status(404).json({ msg: "Message not found" });

    if (message.sender !== username) {
      return res.status(403).json({ msg: "You can only delete your own messages" });
    }

    await Messages.findByIdAndDelete(id);
    res.json({ msg: "Message deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





app.listen(3002, () => console.log(" Server running on http://localhost:3000")); 