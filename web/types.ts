type OllamaChoice = {
  text: string;
  index: number;
  finish_reason: "length" | "stop" | "error" | string; // can be extended if Ollama adds new reasons
};

// Type for usage details
type OllamaUsage = {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
};

// Full response type from Ollama v1/completions
export type OllamaCompletionResponse = {
  id: string;
  object: string;
  created: number; // UNIX timestamp
  model: string;
  system_fingerprint: string;
  choices: OllamaChoice[];
  usage: OllamaUsage;
};

export interface UselessFact {
  id: string;
  text: string;
  source: string;
  source_url: string;
  language: string;
  permalink: string;
}