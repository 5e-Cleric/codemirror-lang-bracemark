import { LRLanguage } from "@codemirror/language"
import { parser } from "../gen/bracemark.js"

export const bracemarkLanguage = LRLanguage.define({
  parser
})