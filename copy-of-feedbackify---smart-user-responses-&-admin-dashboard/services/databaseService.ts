
import { UserResponse } from "../types";

// YAHAN APNA FIREBASE DATABASE URL DALAIN (Create at firebase.google.com)
// Example: "https://your-app-default-rtdb.firebaseio.com/"
const FIREBASE_URL = "https://publiclibk-default-rtdb.firebaseio.com/"; 

export const saveResponseToCloud = async (response: UserResponse): Promise<void> => {
  try {
    // 1. Save to Firebase via REST API
    if (FIREBASE_URL && FIREBASE_URL.startsWith('http')) {
      await fetch(`${FIREBASE_URL}/responses.json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(response)
      });
      console.log("Data synced to Cloud (Firebase)");
    }

    // 2. Fallback to local storage
    const saved = localStorage.getItem('app_responses');
    const responses = saved ? JSON.parse(saved) : [];
    responses.unshift(response);
    localStorage.setItem('app_responses', JSON.stringify(responses));
  } catch (error) {
    console.error("Cloud Save Error:", error);
  }
};

export const fetchAllResponses = async (): Promise<UserResponse[]> => {
  try {
    // 1. Try fetching from Cloud (Firebase)
    if (FIREBASE_URL && FIREBASE_URL.startsWith('http')) {
      const res = await fetch(`${FIREBASE_URL}/responses.json`);
      const data = await res.json();
      
      if (data) {
        // Firebase returns an object of objects, convert to array
        const cloudData = Object.keys(data).map(key => ({
          ...data[key],
          firebaseId: key // optional: store the unique key from firebase
        })).reverse();
        
        // Update local storage to stay in sync
        localStorage.setItem('app_responses', JSON.stringify(cloudData));
        return cloudData;
      }
    }

    // 2. Fallback to Local Storage if Firebase is not setup
    const saved = localStorage.getItem('app_responses');
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Fetch Error:", error);
    const saved = localStorage.getItem('app_responses');
    return saved ? JSON.parse(saved) : [];
  }
};

export const deleteResponseFromCloud = async (id: string, firebaseId?: string): Promise<void> => {
  try {
    if (FIREBASE_URL && firebaseId) {
      await fetch(`${FIREBASE_URL}/responses/${firebaseId}.json`, {
        method: 'DELETE'
      });
    }
  } catch (error) {
    console.error("Delete Error:", error);
  }
};
