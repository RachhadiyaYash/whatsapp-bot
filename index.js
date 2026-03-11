// import express from "express";
// import dotenv from "dotenv";
// import { sendText, sendList } from "./service/whatsappservice.js";
// import { getActiveSession, createSession, updateSessionState } from "./service/dbService.js";

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.get("/", (req, res) => {
//   res.json({ status: "success", message: "Bot Running 🚀" });
// });

// app.post("/webhook", async (req, res) => {
//   try {
//     const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
//     if (!message) return res.sendStatus(200);

//     const userId = message.from;
//     const text = (message.text?.body || "").trim().toLowerCase();
//     // console.log("👤 User:", userId, "💬 Message:", text);

 
//     let session = await getActiveSession(userId);
//     if (!session) session = await createSession(userId);

//     let state = session.state;
//     let newState = state;
//     let reply = "";
//     let sessionEndTime = null;

    
//     switch (state) {
//       case "START":
//         if (text === "hi") {
//           reply = "Welcome! This is STEP1. Please respond with 'step1'.";
//           newState = "STEP1";
//         } else {
//           reply = "Please type 'hi' to start";
//         }
//         await sendText(userId, reply);
//         break;

//       case "STEP1":
//         if (text === "step1") {
//           newState = "STEP2";
//           await sendList(userId);  
//         } else {
//           reply = "STEP1: Please type 'step1'";
//           await sendText(userId, reply);
//         }
//         break;

//       case "STEP2":
//         if (text === "step2") {
//           reply = "Thanks for completing all steps! 🎉";
//           newState = "FINISH";
//           sessionEndTime = new Date();
//           await sendText(userId, reply);
//         } else {
//           reply = "STEP2: Please type 'step2'";
//           await sendText(userId, reply);
//         }
//         break;

//       case "FINISH":
//         reply = "Session already completed. Type 'hi' to start a new session.";
//         await sendText(userId, reply);
//         break;

//       default:
//         reply = "Unknown state. Please type 'hi' to start.";
//         newState = "START";
//         await sendText(userId, reply);
//     }

    
//     if (newState !== state) {
//       await updateSessionState(session.id, newState, sessionEndTime);
//     }

//     res.json({ success: true, session_id: session.id, state: newState, reply });

//   } catch (err) {
//     console.error("❌ Webhook Error:", err.message);
//     res.status(500).json({ success: false, error: "Webhook processing failed" });
//   }
// });

// app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));



import sql from "./db.js";
import express from "express";
import dotenv from "dotenv";
import { sendText, sendList } from "./service/whatsappservice.js";
import { getActiveSession, createSession, updateSessionState } from "./service/dbService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ status: "success", message: "Bot Running 🚀" });
});

app.post("/webhook", async (req, res) => {
  try {
    const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (!message) return res.sendStatus(200);

    const userId = message.from;
    const text = (message.text?.body || "").trim().toLowerCase();
    // console.log("👤 User:", userId, "💬 Message:", text);

 
    let session = await getActiveSession(userId);
    if (!session) session = await createSession(userId);

    let state = session.state;
    let newState = state;
    let reply = "";
    let sessionEndTime = null;

    
    switch (state) {
      case "START":
        if (text === "hi") {
          reply = "Welcome! This is STEP1. Please respond with 'step1'.";
          newState = "STEP1";
        } else {
          reply = "Please type 'hi' to start";
        }
        await sendText(userId, reply);
        break;

      case "STEP1":
        if (text === "step1") {
          newState = "STEP2";
          await sendList(userId);  
        } else {
          reply = "STEP1: Please type 'step1'";
          await sendText(userId, reply);
        }
        break;

      case "STEP2":
        if (text === "step2") {
          reply = "Thanks for completing all steps! 🎉";
          newState = "FINISH";
          sessionEndTime = new Date();
          await sendText(userId, reply);
        } else {
          reply = "STEP2: Please type 'step2'";
          await sendText(userId, reply);
        }
        break;

      case "FINISH":
        reply = "Session already completed. Type 'hi' to start a new session.";
        await sendText(userId, reply);
        break;

      default:
        reply = "Unknown state. Please type 'hi' to start.";
        newState = "START";
        await sendText(userId, reply);
    }

    
    if (newState !== state) {
      await updateSessionState(session.id, newState, sessionEndTime);
    }

    res.json({ success: true, session_id: session.id, state: newState, reply });

  } catch (err) {
    console.error("❌ Webhook Error:", err.message);
    res.status(500).json({ success: false, error: "Webhook processing failed" });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

app.get("/db-test", async (req, res) => {
  try {
    const result = await sql`SELECT NOW()`;
    res.json({ status: "success", time: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});