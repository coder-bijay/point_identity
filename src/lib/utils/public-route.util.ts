export function isPublicRoute(pathname: string): boolean {
  const publicPaths = ['signup', 'reset-password', 'privacy-policy', 'term-of-service'];
  const testFn: (val: string) => boolean = (element) => pathname.includes(element);

  return publicPaths.some(testFn);
}

export function isApiPublicRoute(pathname: string): boolean {
  const publicPaths = ['signin', 'contact', 'signout'];
  const testFn: (val: string) => boolean = (element) => pathname.includes(element);

  return publicPaths.some(testFn);
}
