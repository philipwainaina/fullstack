import axios from "axios";

// Hardcoded for now - change back to env later
const API_URL = "http://localhost:5000";

console.log("Using API URL:", API_URL);

// Create axios client
const client = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Notes API functions
export const NotesAPI = {
  // GET all notes
  list: async (params) => {
    try {
      console.log("Fetching notes...");
      const res = await client.get("/api/notes", { params });
      return res.data;
    } catch (error) {
      console.error("List error:", error);
      throw error;
    }
  },

  // CREATE note
  create: async (payload) => {
    try {
      console.log("Creating note:", payload);
      const res = await client.post("/api/notes", payload);
      return res.data;
    } catch (error) {
      console.error("Create error:", error);
      throw error;
    }
  },

  // UPDATE note
  update: async (id, payload) => {
    try {
      const res = await client.put(`/api/notes/${id}`, payload);
      return res.data;
    } catch (error) {
      console.error("Update error:", error);
      throw error;
    }
  },

  // DELETE note
  remove: async (id) => {
    try {
      const res = await client.delete(`/api/notes/${id}`);
      return res.data;
    } catch (error) {
      console.error("Delete error:", error);
      throw error;
    }
  },
};