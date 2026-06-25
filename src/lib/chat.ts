import { CHAT_SCRIPTS } from "../data/chatScripts";

/**
 * Pick the next canned line for a candidate, cycling through their script.
 * `replyIndex` is how many replies they've already sent. Falls back to a
 * light echo so every match can hold a conversation.
 */
export function cannedReply(candidateId: string, replyIndex: number, userText: string): string {
  const lines = CHAT_SCRIPTS[candidateId];
  if (lines && lines.length > 0) {
    return lines[replyIndex % lines.length];
  }
  const t = userText.trim();
  return t ? `haha “${t}” — okay, you’ve got my attention 😄 tell me more` : "hey! so glad we matched 😊";
}
