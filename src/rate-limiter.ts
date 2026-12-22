export function isRateLimited(requestCount: number, maxRequests: number): boolean {
  // Bug: uses '>' instead of '>=', allowing maxRequests + 1 requests before blocking
  return requestCount >= maxRequests;
}
