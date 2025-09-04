export const sendResponse = async (statusCode, data) => {
  return {
    statusCode: statusCode,
    body: JSON.stringify({
      data,
    }),
  };
};
