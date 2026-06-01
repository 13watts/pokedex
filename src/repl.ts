import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

export async function startREPL(state: State): Promise<void> {
  state.readline.prompt();

  for await (const input of state.readline) {
    const words = cleanInput(input);

    if (words.length === 0) {
      state.readline.prompt();
      continue;
    }

    const commandName = words[0];
    const args = words.slice(1);
    const command = state.commands[commandName];

    if (!command) {
      console.log("Unknown command");
      state.readline.prompt();
      continue;
    }

    try {
      await command.callback(state, ...args);
    } catch (error) {
      console.error(error);
    }

    state.readline.prompt();
  }
}
