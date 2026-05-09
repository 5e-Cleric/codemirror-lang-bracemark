import { LanguageSupport } from "@codemirror/language"
import { bracemarkLanguage } from "./language.js"

export function bracemark() {
  return new LanguageSupport(bracemarkLanguage)
}