export const handler = async (event) => {
  console.log("Event: ", event);

  const apiKey = event.headers["x-api-key"];
  const validApiKeys = ["abc123", "bcd456", "cde789"];

  const response = {
    isAuthorized: false,
    context: {
      userId: "alice123",
    },
  };

  if (validApiKeys.includes(apiKey)) {
    response.isAuthorized = true;
  }

  console.log(response);

  return response;
};
