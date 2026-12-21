import { stegaClean } from "next-sanity";
import CopyCodeButton from "@/components/CopyCodeButton";
import { codeLanguages } from "@/lib/codeLanguages";
import { highlightCode } from "@/lib/highlightCode";
import type { RichTextType } from "@/lib/sanity/queries";

/** Colours by kind of token, chosen to be readable on the dark `surface-code`. */
const tokenClassNames: Record<string, string> = {
  "attr-name": "text-sky-300",
  "attr-value": "text-emerald-300",
  boolean: "text-amber-300",
  builtin: "text-sky-300",
  "class-name": "text-sky-300",
  comment: "text-zinc-400 italic",
  constant: "text-amber-300",
  function: "text-sky-300",
  important: "text-violet-300",
  keyword: "text-violet-300",
  number: "text-amber-300",
  property: "text-sky-300",
  selector: "text-pink-300",
  string: "text-emerald-300",
  tag: "text-pink-300",
  title: "text-violet-300",
  url: "text-emerald-300",
};

const tokenClassName = (types: string[]) =>
  types.map((type) => tokenClassNames[type]).find(Boolean);

const CodeBlock = ({ value }: { value: RichTextType<"codeBlock"> }) => {
  const { code, language, hasCopyButton } = stegaClean(value);
  if (!code) {
    return null;
  }

  const languageTitle = codeLanguages.find(
    (option) => option.value === language && option.value !== "plain",
  )?.title;
  return (
    <div className="surface-code not-prose clear-both my-6 overflow-hidden rounded-lg border">
      {hasCopyButton ? (
        <div className="flex items-center justify-between border-b py-1 pr-2 pl-4 text-muted-foreground text-xs">
          <span>{languageTitle}</span>
          <CopyCodeButton code={code} />
        </div>
      ) : null}
      <pre className="overflow-x-auto p-4 font-mono text-sm normal-case tracking-normal [tab-size:2]">
        <code>
          {highlightCode(code, language).map(({ start, text, types }) => (
            <span className={tokenClassName(types)} key={start}>
              {text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
};
export default CodeBlock;
