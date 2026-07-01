import axios from "axios";

const LOG_API_URL = "http://4.224.186.213/evaluation-service/logs";
let authToken = null;

export function setAuthToken(token) {
  authToken = token;
}

export async function Log(stack, level, pkg, message) {
  try {
    await axios.post(
      LOG_API_URL,
      { stack, level, package: pkg, message },
      {
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {})
        }
      }
    );
  } catch (err) {
    console.error("Log API call failed:", err.message);
  }
}