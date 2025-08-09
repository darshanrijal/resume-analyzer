export interface FSItem {
	id: string;
	uid: string;
	name: string;
	path: string;
	is_dir: boolean;
	parent_id: string;
	parent_uid: string;
	created: number;
	modified: number;
	accessed: number;
	size: number | null;
	writable: boolean;
}

export interface PuterUser {
	uuid: string;
	username: string;
}

export interface KVItem {
	key: string;
	value: string;
}

export interface ChatMessageContent {
	type: "file" | "text";
	puter_path?: string;
	text?: string;
}

export interface ChatMessage {
	role: "user" | "assistant" | "system";
	content: string | ChatMessageContent[];
}

export interface PuterChatOptions {
	model?: string;
	stream?: boolean;
	max_tokens?: number;
	temperature?: number;
	tools?: Array<{
		type: "function";
		function: {
			name: string;
			description: string;
			parameters: {
				type: string;
				properties: Record<string, unknown>;
				required?: string[];
			};
		};
	}>;
}

export interface AIResponse {
	index: number;
	message: {
		role: string;
		content:
			| string
			| Array<
					{ type: "text"; text: string } | { type: "file"; puter_path: string }
			  >;
		refusal: string | null;
		annotations: unknown[];
	};
	logprobs: unknown | null;
	finish_reason: string;
	usage: Array<{
		type: string;
		model: string;
		amount: number;
		cost: number;
	}>;
	via_ai_chat_service: boolean;
}
