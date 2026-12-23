import type { Rule } from 'eslint'

export const noComments: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Keep every comment, header, directive and JSDoc out of the code.' },
    schema: [],
    messages: { comment: 'No comments in code: let a name say it, or write the reason in docs/decisions/log.md.' },
  },
  create(context) {
    return {
      Program() {
        for (const { loc } of context.sourceCode.getAllComments()) {
          if (loc) context.report({ loc, messageId: 'comment' })
        }
      },
    }
  },
}
