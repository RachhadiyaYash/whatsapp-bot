// import { pool } from "../db.js";


// export async function getActiveSession(userId) {
//   const res = await pool.query(
//     `SELECT * FROM bot_sessions WHERE user_id=$1 AND session_end IS NULL ORDER BY id DESC LIMIT 1`,
//     [userId]
//   );
//   return res.rows[0] || null;
// }


// export async function createSession(userId) {
//   const res = await pool.query(
//     `INSERT INTO bot_sessions(user_id, state, created_at, updated_at)
//      VALUES($1, 'START', NOW(), NOW()) RETURNING *`,
//     [userId]
//   );
//   return res.rows[0];
// }

// export async function updateSessionState(sessionId, newState, sessionEnd = null) {
//   if (sessionEnd) {
//     await pool.query(
//       `UPDATE bot_sessions SET state=$1, updated_at=NOW(), session_end=$2 WHERE id=$3`,
//       [newState, sessionEnd, sessionId]
//     );
//   } else {
//     await pool.query(
//       `UPDATE bot_sessions SET state=$1, updated_at=NOW() WHERE id=$2`,
//       [newState, sessionId]
//     );
//   }
// }


import sql from "../db.js";

export async function getActiveSession(userId) {
  const res = await sql`
    SELECT * 
    FROM bot_sessions 
    WHERE user_id = ${userId} 
    AND session_end IS NULL 
    ORDER BY id DESC 
    LIMIT 1
  `;
  
  return res[0] || null;
}

export async function createSession(userId) {
  const res = await sql`
    INSERT INTO bot_sessions(user_id, state, created_at, updated_at)
    VALUES (${userId}, 'START', NOW(), NOW())
    RETURNING *
  `;

  return res[0];
}

export async function updateSessionState(sessionId, newState, sessionEnd = null) {

  if (sessionEnd) {
    await sql`
      UPDATE bot_sessions 
      SET state = ${newState},
          updated_at = NOW(),
          session_end = ${sessionEnd}
      WHERE id = ${sessionId}
    `;
  } else {
    await sql`
      UPDATE bot_sessions 
      SET state = ${newState},
          updated_at = NOW()
      WHERE id = ${sessionId}
    `;
  }
}