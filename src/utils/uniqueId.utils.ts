export function generateUniqueJobId(): string {
  const now = Date.now();
  const uniqueId = now % 100000;
  const paddedId = uniqueId.toString().padStart(5, '0');
  return `JOB-${paddedId}`;
}
