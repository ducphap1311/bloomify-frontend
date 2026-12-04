export type TAssistantRole = "user" | "assistant";

export type TAssistantMessageStatus =
  "pending" | "streaming" | "sent" | "failed";

export type TAssistantToolStatus = "running" | "done" | "failed";

export interface IAssistantToolStep {
  id: string;
  name: string;
  status: TAssistantToolStatus;
}

export type TAssistantActionType =
  "playlist_created" | "songs_added" | "songs_removed";

export interface IAssistantAction {
  type: TAssistantActionType;
  playlistId: string;
  name: string;
  songCount: number;
  added?: number;
  removed?: number;
}

export interface IAssistantMessage {
  id: string;
  role: TAssistantRole;
  text: string;
  createdAt: string;
  status: TAssistantMessageStatus;
  isLocalOnly?: boolean;
  steps?: IAssistantToolStep[];
  actions?: IAssistantAction[];
}

export interface IAssistantServerMessage {
  _id: string;
  role: TAssistantRole;
  content: string;
  createdAt: string;
  actions?: IAssistantAction[];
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
  actions?: IAssistantAction[];
}

export interface IAssistantLimit {
  msg: string;
  code?: string;
}

export interface IAssistantStreamHandlers {
  onDelta: (text: string) => void;
  onTool: (step: IAssistantToolStep) => void;
  onAction: (action: IAssistantAction) => void;
  onLimit: (limit: IAssistantLimit) => void;
}
