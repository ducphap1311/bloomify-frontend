// libs
import { EventSourceParserStream } from "eventsource-parser/stream";
// types
import type {
  IAskAssistantInput,
  IAssistantAction,
  IAssistantLimit,
  IAssistantStreamHandlers,
  IAssistantStreamResult,
  IAssistantToolStep
} from "@/types/Assistant";
// others
import CONSTANTS from "@/constants";
import {
  ApiResponseError,
  createApiResponseError,
  createNetworkError
} from "@/lib/errors";
import {
  getAccessToken,
  notifyUnauthorized,
  refreshAccessToken,
  removeAccessToken
} from "@/services/auth";

const { ASSISTANT_ASK_STREAM } = CONSTANTS.ENDPOINTS;

interface IStreamEventData {
  text?: string;
  answer?: string;
  msg?: string;
  actions?: IAssistantAction[];
}

const postQuestion = async (question: string, token: string | null) => {
  try {
    return await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}${ASSISTANT_ASK_STREAM}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ question } satisfies IAskAssistantInput)
      }
    );
  } catch {
    throw createNetworkError();
  }
};

const postWithFreshToken = async (question: string) => {
  const response = await postQuestion(question, getAccessToken());
  if (response.status !== 401) return response;

  let token: string;
  try {
    token = await refreshAccessToken();
  } catch {
    removeAccessToken();
    notifyUnauthorized();

    return response;
  }

  return postQuestion(question, token);
};

const readStreamMessage = async <T>(reader: ReadableStreamDefaultReader<T>) => {
  try {
    return await reader.read();
  } catch {
    throw createNetworkError();
  }
};

const parseEventData = <T = IStreamEventData>(data: string): T =>
  JSON.parse(data || "{}");

export const askAssistantStream = async (
  question: string,
  { onDelta, onTool, onAction, onLimit }: IAssistantStreamHandlers
): Promise<IAssistantStreamResult> => {
  const response = await postWithFreshToken(question);
  const isEventStream = response.headers
    .get("content-type")
    ?.startsWith("text/event-stream");

  if (!response.ok || !isEventStream || !response.body) {
    throw await createApiResponseError(response);
  }

  const reader = response.body
    .pipeThrough(new TextDecoderStream())
    .pipeThrough(new EventSourceParserStream())
    .getReader();

  for (;;) {
    const { value: message, done } = await readStreamMessage(reader);
    if (done) break;

    const { event } = message;

    if (event === "tool") {
      onTool(parseEventData<IAssistantToolStep>(message.data));
      continue;
    }
    if (event === "action") {
      onAction(parseEventData<IAssistantAction>(message.data));
      continue;
    }
    if (event === "limit") {
      onLimit(parseEventData<IAssistantLimit>(message.data));
      continue;
    }

    const data = parseEventData(message.data);

    if (event === "delta") onDelta(data.text ?? "");
    if (event === "done" || event === "refusal") {
      return { event, answer: data.answer ?? "", actions: data.actions };
    }
    if (event === "error") throw new ApiResponseError({ msg: data.msg });
  }

  throw new ApiResponseError({});
};
