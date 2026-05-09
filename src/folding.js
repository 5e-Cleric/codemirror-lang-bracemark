import { foldService, syntaxTree } from "@codemirror/language"

export const bracemarkFolding = foldService.of((state, start) => {
  let tree = syntaxTree(state)
  let node = tree.resolveInner(start, 1)

  if (
    node.name === "PageBreak" ||
    node.name === "SnippetBreak" ||
    node.name === "ColumnBreak"
  ) {
    return { from: node.from, to: node.to }
  }

  return null
})