import { IDE } from "..";

import { createNewPromptFile } from "./createNewPromptFile";
import { getPromptFiles } from "./getPromptFiles";
import { slashCommandFromPromptFile } from "./slashCommandFromPromptFile";

export const DEFAULT_PROMPTS_FOLDER = ".prompts";

export { getPromptFiles, createNewPromptFile, slashCommandFromPromptFile };
