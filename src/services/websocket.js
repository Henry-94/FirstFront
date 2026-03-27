let socket = null;

export const connectWebSocket = (onMessage) => {
  socket = new WebSocket("wss://firstbackend-fpqb.onrender.com/ws");

  socket.onopen = () => {
    console.log("WebSocket connecté");
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onMessage(data);
  };

  socket.onclose = () => {
    console.log("WebSocket déconnecté");
  };
};

export const sendMessage = (data) => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(data));
  }
};