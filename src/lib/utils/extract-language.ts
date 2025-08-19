export function extractLanguageFromPath(path: string): string | null {
  const pathSegments = path.split('/').filter((segment) => segment);

  // Assuming the language code is the first segment in the path
  if (pathSegments.length > 0) {
    return pathSegments[0];
  }
  return null;
}
