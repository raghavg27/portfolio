import richText from "@/components/richText";
import { sentences } from "@/lib/text";

// Puts each sentence on its own line. **bold** and `code` markers work.
export default function Lines({ text }) {
  return sentences(text).map((line, i) => (
    <span className="ln" key={i}>
      {richText(line)}
    </span>
  ));
}
