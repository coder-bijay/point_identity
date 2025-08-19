export const getPathWithoutLocal = (segment: string) => {
  const segments = segment.split('/');
  const nonEmptySegments = segments.filter((item) => item.length > 0);
  const segmentsWithoutLocale = nonEmptySegments.slice(1);

  return segmentsWithoutLocale.join('/');
};
