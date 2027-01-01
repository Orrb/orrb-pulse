// Pure formatter shared by the generator and the browser manager. No argument evaluation.
function serializable(value, depth = 0) {
  if (depth > 12) return false;
  if (value === null || ["string", "boolean"].includes(typeof value))
    return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (Array.isArray(value))
    return value.every((x) => serializable(x, depth + 1));
  if (!value || typeof value !== "object" || "$$typeof" in value) return false;
  return (
    Object.getPrototypeOf(value) === Object.prototype &&
    Object.values(value).every((x) => serializable(x, depth + 1))
  );
}
function expression(value) {
  return JSON.stringify(value, null, 2);
}
export function formatUsage(
  name,
  fields,
  args = {},
  defaults = {},
  explicit = [],
) {
  const merged = new Map(fields.map((field) => [field.name, field.expression]));
  for (const [key, value] of Object.entries(args)) {
    if (value === undefined) {
      merged.delete(key);
      continue;
    }
    if (typeof value?.jsx === "string") {
      merged.set(key, value.jsx);
      continue;
    }
    if (!serializable(value) || key === "ref" || key === "key") continue;
    if (typeof value === "string" && value.startsWith("data:image")) {
      merged.set(key, '"https://example.com/photo.jpg"');
      continue;
    }
    if (
      merged.has(key) &&
      /^(?:sampleImage|exampleNode|themePreviewNode|boxPreviewNode|copyIconNode)(?:\.|$)/.test(
        merged.get(key),
      )
    )
      continue;
    const dimensionText =
      ["Box", "Stack", "HStack", "Surface"].includes(name) &&
      [
        "basis",
        "width",
        "height",
        "minWidth",
        "maxWidth",
        "minHeight",
        "maxHeight",
      ].includes(key) &&
      typeof value === "string" &&
      /^\d+(?:\.\d+)?$/.test(value);
    merged.set(key, expression(dimensionText ? Number(value) : value));
  }
  const children =
    name === "CurrencyText" ||
    (name === "NumericText" &&
      merged.has("value") &&
      merged.get("value") !== "undefined")
      ? undefined
      : merged.get("children");
  merged.delete("children");
  const props = [];
  for (const [key, expression] of merged) {
    const raw =
      typeof expression === "string"
        ? expression
            .replace(/^\(\)\s*=>\s*undefined$/, "() => undefined")
            .replace(/^copyIconNode$/, '<Icon name="copy" />')
        : expression;
    if (raw === "undefined" || raw === undefined) continue;
    if (!explicit.includes(key) && defaults[key] === raw) continue;
    if (raw === "true") props.push(key);
    else if (/^"(?:[^"\\]|\\.)*"$/.test(raw)) {
      try {
        const val = JSON.parse(raw);
        props.push(
          !/[<>&"\n\r]/.test(val)
            ? key + '="' + val + '"'
            : key + "={" + raw + "}",
        );
      } catch {
        props.push(key + "={" + raw + "}");
      }
    } else props.push(key + "={" + raw + "}");
  }
  let child = "";
  if (children && children !== "undefined" && children !== "null") {
    if (children === "exampleNode") child = "<Text>Your morning commute</Text>";
    else if (children === "themePreviewNode")
      child = "<Text>Theme-aware content</Text>";
    else if (children === "boxPreviewNode")
      child = "<Text>Example content</Text>";
    else if (children.startsWith('"')) {
      try {
        const value = JSON.parse(children);
        child = /[<>{}&\n]/.test(value) ? "{" + children + "}" : value;
      } catch {
        child = "{" + children + "}";
      }
    } else if (children.startsWith("<")) child = children;
    else child = "{" + children + "}";
  }
  const inline =
    "<" +
    name +
    (props.length ? " " + props.join(" ") : "") +
    (child ? ">" + child + "</" + name + ">" : " />");
  if (inline.length <= 95 && !inline.includes("\n")) return inline;
  const lines = props
    .map((prop) => "  " + prop.replaceAll("\n", "\n  "))
    .join("\n");
  if (!child) return "<" + name + (lines ? "\n" + lines + "\n" : " ") + "/>";
  return (
    "<" +
    name +
    (lines ? "\n" + lines + "\n" : "") +
    ">\n  " +
    child.replaceAll("\n", "\n  ") +
    "\n</" +
    name +
    ">"
  );
}
