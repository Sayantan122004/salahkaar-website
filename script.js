console.log("JS Loaded");
document.addEventListener("DOMContentLoaded", function() {

  const chatBtn = document.getElementById("chatBtn");
  const chatbox = document.getElementById("chatbox");

  const chatTab = document.getElementById("chatTab");
  const voiceTab = document.getElementById("voiceTab");

  const chatContent = document.getElementById("chatContent");
  const voiceContent = document.getElementById("voiceContent");

  const messages = document.getElementById("messages");

  // Toggle chatbot
  chatBtn.onclick = () => {
    chatbox.style.display =
      chatbox.style.display === "none" ? "block" : "none";
  };

  // Tabs
  chatTab.onclick = () => {
    chatContent.style.display = "block";
    voiceContent.style.display = "none";
    chatTab.classList.add("active");
    voiceTab.classList.remove("active");
  };

  voiceTab.onclick = () => {
    chatContent.style.display = "none";
    voiceContent.style.display = "block";
    voiceTab.classList.add("active");
    chatTab.classList.remove("active");
  };

  // Add message
  window.addMessage = function(text) {
    const div = document.createElement("div");
    div.innerText = text;
    messages.appendChild(div);
  };

  // Send message
  window.sendMessage = function() {
    const input = document.getElementById("userInput");
    const text = input.value.toLowerCase();

    addMessage("You: " + text);
    respond(text);

    input.value = "";
  };

  // Bot logic
  function respond(text) {
    let reply = "";

    if (text.includes("hi")) {
      reply = "Hello! Welcome to Salahkaar Consultants.";
    }
    else if (text.includes("services")) {
      document.getElementById("services").scrollIntoView({behavior:"smooth"});
      reply = "Here are our services 👇";
    }
    else if (text.includes("hr consulting")) {
      reply = "HR Consulting helps improve company performance and growth 💼";
    }
    else if (text.includes("recruitment")) {
      reply = "Recruitment helps you hire the best talent 👥";
    }
    else if (text.includes("contact")) {
      document.getElementById("contact").scrollIntoView({behavior:"smooth"});
      reply = "Here is our contact section 📞";
    }
    else {
      reply = "Ask me about services or say 'go to contact'";
    }

    addMessage("Bot: " + reply);
    speak(reply);
  }

  // Voice
  window.startVoice = function() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.start();

    recognition.onresult = function(event) {
      const text = event.results[0][0].transcript;
      document.getElementById("userInput").value = text;
      sendMessage();
    };
  };

  // Speak
  function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(speech);
  }

});