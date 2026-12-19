export const getThemeColor = (token, alpha = 1) => {
  const color = getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${token}`)
    .trim();

  if (!color) {
    throw new Error(`Theme color token "--color-${token}" is not defined`);
  }

  return `rgb(${color} / ${alpha})`;
};
