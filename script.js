function addMessage(userMsg, botMsg){

    const chatBox = document.getElementById("chatBox");

    chatBox.innerHTML += `
        <div class="user-message">${userMsg}</div>
        <div class="bot-message">${botMsg}</div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(option){

    switch(option){

        case "track":
            addMessage(
                "📦 Track Order",
                "Your order has been shipped and will arrive within 2-3 business days."
            );
            break;

        case "return":
            addMessage(
                "↩ Return Policy",
                "Products can be returned within 7 days of delivery with a valid receipt."
            );
            break;

        case "payment":
            addMessage(
                "💳 Payment Issue",
                "Please verify your card details or try another payment method."
            );
            break;

        case "contact":
            addMessage(
                "📞 Contact Us",
                "Email: support@example.com <br><br> Phone: +91 9876543210"
            );
            break;

        case "hours":
            addMessage(
                "🕒 Working Hours",
                "Our support team is available Monday to Saturday, 9:00 AM to 6:00 PM."
            );
            break;

        case "exit":
            addMessage(
                "🚪 Exit",
                "Thank you for contacting Customer Support. Have a great day!"
            );
            break;
    }
}

function sendMessage(){

    const input = document.getElementById("userInput");

    let text = input.value.trim();

    if(text === "") return;

    let userText = text.toLowerCase();
    let botResponse = "";

    if(userText.includes("track") || userText.includes("order")){
        botResponse = "📦 Your order is currently in transit.";
    }
    else if(userText.includes("return")){
        botResponse = "↩ Products can be returned within 7 days.";
    }
    else if(userText.includes("payment")){
        botResponse = "💳 Please check your payment details and try again.";
    }
    else if(userText.includes("contact") || userText.includes("support")){
        botResponse = "📞 Call us at +91 9876543210 or email support@example.com";
    }
    else if(userText.includes("hours") || userText.includes("time")){
        botResponse = "🕒 We are available Monday to Saturday, 9 AM to 6 PM.";
    }
    else if(userText.includes("hello") || userText.includes("hi")){
        botResponse = "👋 Hello! How can I assist you today?";
    }
    else{
        botResponse = "❌ Sorry, I didn't understand that. Please ask about orders, returns, payments, contact support, or working hours.";
    }

    addMessage(text, botResponse);

    input.value = "";
}

document.getElementById("userInput").addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        sendMessage();
    }
});