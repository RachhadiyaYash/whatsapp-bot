import axios from "axios";

const API_URL = process.env.API_URL 

export async function sendText(to, text) {
  const payload = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to,
    type: "text",
    text: { body: text },
  };

  try {
    const res = await axios.post(API_URL, payload, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("✅ Text sent:", text);
    return res.data;
  } catch (err) {
    console.error("❌ Error sending text:", err.message);
  }
}


export async function sendList(to, buttonText = "Select Option") {
 
  const listRows = [
    { id: "A1", title: "Option 1", description: "Description 1" },
    { id: "A2", title: "Option 2", description: "Description 2" },
  ];

  const payload = {
    messaging_product: "whatsapp",
    to,
    type: "interactive",
    interactive: {
      type: "list",
      header: { type: "text", text: "Select Option" },
      body: { text: "Choose one from the list" },
      action: {
        button: buttonText,
        sections: [
          {
            title: "Options",
            rows: listRows,
          },
        ],
      },
    },
  };

  try {
    const res = await axios.post(API_URL, payload, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("✅ List sent");
    return res.data;
  } catch (err) {
    console.error("❌ Error sending list:", err.message);
  }
}