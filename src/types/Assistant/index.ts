export type TAssistantRole = "user" | "assistant";

export type TAssistantMessageStatus =
  "pending" | "streaming" | "sent" | "failed";

export interface IAssistantMessage {
  id: string;
  role: TAssistantRole;
  text: string;
  createdAt: string;
  status: TAssistantMessageStatus;
  isLocalOnly?: boolean;
}

export interface IAssistantServerMessage {
  _id: string;
  role: TAssistantRole;
  content: string;
  createdAt: string;
}

export interface IAssistantMessagesResponse {
  messages: IAssistantServerMessage[];
}

export interface IAskAssistantInput {
  question: string;
}

export interface IAssistantStreamResult {
  event: "done" | "refusal";
  answer: string;
}
