import api from "./api";

// get all connections (chat list)
export const getConversations = () =>
  api.get("/connect/requests"); // reuse existing API