import api from "./api";

//  Get connection status
export const getConnectionStatus = (userId) =>
  api.get(`/connect/status/${userId}`);

//  Send connection request
export const sendConnectionRequest = (data) => api.post(`/connect`, data);

//  Get all requests (incoming / sent)
export const getRequests = () => api.get("/connect/requests");

//  Accept request
export const acceptRequest = (id) =>
  api.patch(`/connect/${id}/accept`);

//  Reject request
export const rejectRequest = (id) =>
  api.patch(`/connect/${id}/reject`);