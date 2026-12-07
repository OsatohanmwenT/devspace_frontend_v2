// The backend's error shape: { error: { code, message, request_id } }.
// Status 0 means the request never got an answer. Keep requestId for support;
// never log tokens or submissions next to it.
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly requestId: string | null = null,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const isApiError = (error: unknown, code?: string): error is ApiError =>
  error instanceof ApiError && (code === undefined || error.code === code);
