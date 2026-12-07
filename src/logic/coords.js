// Convert a pointer position in CSS pixels to the 360 x 640 game space.
export function toGameCoords(clientX, clientY, rect, width, height) {
  return {
    x: (clientX - rect.left) * (width / rect.width),
    y: (clientY - rect.top) * (height / rect.height),
  };
}
