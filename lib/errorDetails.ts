type ErrorDetails = {
  message: string;
  digest?: string;
  stack?: string;
};

const readDigest = (error: Error) =>
  "digest" in error && typeof error.digest === "string"
    ? error.digest
    : undefined;

/**
 * Normalises a thrown value for display. Anything can be thrown, so non-Error
 * values are stringified rather than assumed to have a message or stack.
 */
export const toErrorDetails = (error: unknown): ErrorDetails => {
  if (error instanceof Error) {
    return {
      message: `${error.name}: ${error.message}`,
      digest: readDigest(error),
      stack: error.stack,
    };
  }
  return { message: `Non-error value thrown: ${String(error)}` };
};
