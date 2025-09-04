import { sendResponse } from "../../utils/responses/index.mjs";

export const handler = async (event) => {
  return sendResponse(200, "Lägg till en todo");
};
