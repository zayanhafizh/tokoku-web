const DEFAULT_ERROR_MESSAGE = "Terjadi kesalahan. Silakan coba lagi.";

type ApiErrorOptions = {
  code?: string;
  requestUrl: string;
  responseBody: Record<string, unknown>;
  status: number;
};

export class ApiError extends Error {
  readonly code?: string;
  readonly requestUrl: string;
  readonly responseBody: Record<string, unknown>;
  readonly status: number;

  constructor(message: string, options: ApiErrorOptions) {
    super(message);
    this.name = "ApiError";
    this.code = options.code;
    this.requestUrl = options.requestUrl;
    this.responseBody = options.responseBody;
    this.status = options.status;
  }
}

export function normalizeErrorMessage(
  message: unknown,
  fallback = DEFAULT_ERROR_MESSAGE,
) {
  if (Array.isArray(message)) {
    const messages = message
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);

    return messages.length > 0 ? messages.join("; ") : fallback;
  }

  if (typeof message === "string" && message.trim()) {
    return message.trim();
  }

  return fallback;
}

export function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return normalizeErrorMessage(error.message);
  }

  return normalizeErrorMessage(error);
}

export type FieldValueError = {
  pesertaRegistrasiFieldConfigId: string | null;
  fieldKey: string | null;
  message: string;
};

export function getFieldValueErrors(error: unknown): FieldValueError[] {
  if (!(error instanceof ApiError)) return [];

  const raw = error.responseBody?.errors;

  if (!Array.isArray(raw)) return [];

  return raw.flatMap((item) => {
    if (typeof item !== "object" || item === null) return [];

    const record = item as Record<string, unknown>;
    const message = record.message;

    if (typeof message !== "string" || !message.trim()) return [];

    return [
      {
        pesertaRegistrasiFieldConfigId:
          typeof record.pesertaRegistrasiFieldConfigId === "string"
            ? record.pesertaRegistrasiFieldConfigId
            : null,
        fieldKey: typeof record.fieldKey === "string" ? record.fieldKey : null,
        message: message.trim(),
      },
    ];
  });
}
