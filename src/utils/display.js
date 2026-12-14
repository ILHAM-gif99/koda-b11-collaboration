export const clearScreen = () => {
  console.clear();
  process.stdout.write("\x1b[3J\x1b[2J\x1b[H");
};

export const displayBanner = () => {
  console.log("");
  console.log(" ┌──────────────────────────────────────────────────────────┐");
  console.log(" │                    McDonald's CLI App                    │");
  console.log(" └──────────────────────────────────────────────────────────┘");
};
