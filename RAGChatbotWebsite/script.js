function sendMessage() {
  const input = document.getElementById('userInput');
  const chatbox = document.getElementById('chatbox');
  
  if (input.value.trim() === "") return;

  // Display user message
  const userMsg = document.createElement('p');
  userMsg.textContent = "You: " + input.value;
  userMsg.style.fontWeight = "bold";
  chatbox.appendChild(userMsg);

  // Simulate AI response (later replace with Flowise API)
  const aiMsg = document.createElement('p');
  aiMsg.textContent = "AI: " + "This is where Flowise answers will appear.";
  chatbox.appendChild(aiMsg);

  // Clear input
  input.value = "";

  // Scroll chatbox to bottom
  chatbox.scrollTop = chatbox.scrollHeight;
}
