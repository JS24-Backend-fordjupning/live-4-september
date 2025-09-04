import { sendResponse } from "../../utils/responses/index.mjs";

const todos = [
  { todo: "Köp kaffe" },
  { todo: "Köp kaka" },
  { todo: "Brygg kaffe" },
  { todo: "Drick kaffe" },
];

export const handler = async (event) => {
  return sendResponse(200, todos);
};
