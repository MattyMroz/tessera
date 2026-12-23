export const LANGUAGE_NAMES = ['typescript', 'json', 'css', 'html', 'python', 'rust', 'shell', 'yaml', 'toml'] as const

export type Language = (typeof LANGUAGE_NAMES)[number]

export type WordKind = 'keyword' | 'string' | 'constant' | 'function' | 'comment'

type Rule = readonly [kind: WordKind | undefined, find: RegExp, hole?: RegExp]

const SLASH_COMMENT = /\/\/.*|\/\*[\s\S]*?\*\//
const HASH_COMMENT = /(?<=^|\s)#.*/
const QUOTED = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/
const NUMBER = /\b\d\w*(?:\.\d\w*)*/
const CAPITALS = /\b[A-Z][A-Z\d_]+\b/
const SIGNS = /=>|->|(?<=\s)[<>]=?(?=\s)|[-+*%=!|&^]+|\?+(?!\.)|(?<!<)\/(?!>)/

const PYTHON_TEXT = `(?:"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|${QUOTED.source})`

const TYPESCRIPT: readonly Rule[] = [
  ['comment', SLASH_COMMENT],
  ['string', QUOTED],
  ['string', /`(?:\\[\s\S]|[^`\\])*`/, /\$\{[^{}]*\}/g],
  ['string', /(?<=(?:^|[=(,:[!&|?{;>]|\breturn)\s*)\/(?![*/\s>])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[a-z]*/],
  [undefined, /(?<=(?<![\w$)])<\/?[\w.]*(?:\s(?:[^<>]|=>)*)?>)[^<>{}]+(?=[<{])/],
  ['function', /(?<=<\/|(?<![\w$)])<)[A-Za-z][\w.-]*/],
  ['constant', /(?<=\s)[\w:-]+(?==["'{])/],
  ['constant', /(?<=[:<|,&]\s*)(?:string|number|boolean|unknown|never|void)\b/],
  [
    'keyword',
    /(?<![\w$]|(?<!\.\.)\.)(?:as|async|await|break|case|catch|class|const|continue|default|delete|do|else|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|readonly|return|satisfies|static|switch|throw|try|type|typeof|var|while|yield)(?![\w$]|\s*[?,:}])|\bdefault(?=:)|(?<=\bas )const\b/,
  ],
  ['constant', /\b(?:true|false|null|undefined|this|super)\b/],
  ['constant', NUMBER],
  ['constant', CAPITALS],
  ['function', /[A-Za-z_$][\w$]*(?=(?:<[^<>()]*>)?\()/],
  ['keyword', SIGNS],
]

const JSON_RULES: readonly Rule[] = [
  ['comment', SLASH_COMMENT],
  ['constant', /"(?:\\.|[^"\\\n])*"(?=\s*:)/],
  ['string', QUOTED],
  ['constant', /\b(?:true|false|null)\b/],
  ['constant', NUMBER],
]

const CSS: readonly Rule[] = [
  ['comment', /\/\*[\s\S]*?\*\//],
  ['string', QUOTED],
  ['keyword', /@[\w-]+|!important\b/],
  ['constant', /--[\w-]+|#[\da-fA-F]{3,8}\b(?=[^{}]*[;}])|(?<![\w-])[a-z-]+(?=\s*:[^{};]*[;}])/],
  ['constant', /(?<![\w#.-])[-+]?(?:\d+\.)?\d+(?:%|[a-z]+)?/],
  ['function', /[\w-]+(?=\()|[.#][A-Za-z_-][\w-]*(?=[^;{}]*\{)/],
]

const HTML: readonly Rule[] = [
  ['comment', /<!--[\s\S]*?-->/],
  ['keyword', /(?<=<)![\w ]+/],
  ['function', /(?<=<\/?)[A-Za-z][\w:-]*/],
  ['string', /(?<==\s*)(?:"[^"]*"|'[^']*')/],
  ['constant', /(?<=<[^<>]*\s)[\w:@.-]+|&#?\w+;/],
]

const PYTHON: readonly Rule[] = [
  ['comment', /#.*/],
  ['string', new RegExp(`(?<!\\w)[rR]?[fF][rR]?${PYTHON_TEXT}`), /\{[^{}]*\}/g],
  ['string', new RegExp(`(?<!\\w)[rRbBuU]{0,2}${PYTHON_TEXT}`)],
  [
    'keyword',
    /(?<![\w.])(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)(?!\w|\s*=[^=])/,
  ],
  ['constant', /\b(?:True|False|None|self|cls)\b/],
  ['constant', NUMBER],
  ['constant', CAPITALS],
  ['function', /@[\w.]+|\w+(?=\()/],
  ['keyword', SIGNS],
]

const RUST: readonly Rule[] = [
  ['comment', SLASH_COMMENT],
  ['string', /b?r?"(?:\\[\s\S]|[^"\\])*"|b?'(?:\\[^']+|[^'\\])'/],
  ['constant', /#!?\[[^\]\n]*\]|'[a-z_]\w*/],
  [
    'keyword',
    /(?<![\w.])(?:as|async|await|break|const|continue|crate|dyn|else|enum|extern|fn|for|if|impl|in|let|loop|match|mod|move|mut|pub|ref|return|static|struct|super|trait|type|unsafe|use|where|while)\b/,
  ],
  ['constant', /\b(?:true|false|self|Self)\b/],
  ['constant', NUMBER],
  ['constant', CAPITALS],
  ['function', /\w+(?:!|(?=(?:(?:::)?<[^()]*>)?\())/],
  ['keyword', SIGNS],
]

const SHELL: readonly Rule[] = [
  ['comment', HASH_COMMENT],
  ['string', /"(?:\\[\s\S]|[^"\\])*"/, /\$(?:\w+|\{[^}]*\})/g],
  ['string', /'[^']*'/],
  ['constant', /\$(?:\w+|\{[^}]*\}|[@#?$!*])|(?<=\s)--?[A-Za-z][\w-]*/],
  ['keyword', /(?<=(?:(?<!\\\n)^|[;&|(])\s*)(?:if|then|else|elif|fi|for|while|until|do|done|case|esac|function|export|local|return)\b|(?<=\bfor \w+ )in\b/],
  ['function', /(?<=(?:(?<!\\\n)^|[;&|(]|\b(?:if|then|else|elif|while|until|do)\s)\s*)[\w./@~-]+(?!\S*=)/],
  ['keyword', /&&|\|\|?|>>?|<(?!<)/],
]

const SETTINGS: readonly Rule[] = [
  ['comment', HASH_COMMENT],
  ['function', /(?<=^\s*)\[+[\w.'"-]+\]+(?=\s*(?:#.*)?$)/],
  ['constant', /(?<=^[\s-]*)(?:[\w./@-]+|"[^"\n]*"|'[^'\n]*')(?=\s*=|:(?:\s|$))/],
  ['string', QUOTED],
  ['constant', /(?<![\w.-])(?:true|false|null|\d[\w.:-]*)(?=\s*(?:[,\]}#]|$))/],
  ['string', /(?<=:[ \t]+|^[ \t]*-[ \t]+)[^\s"'[\]{}&*|>#](?:[^#\n]*[^#\s])?/],
]

export const LANGUAGES: Readonly<Record<Language, readonly Rule[]>> = {
  typescript: TYPESCRIPT,
  json: JSON_RULES,
  css: CSS,
  html: HTML,
  python: PYTHON,
  rust: RUST,
  shell: SHELL,
  yaml: SETTINGS,
  toml: SETTINGS,
}
