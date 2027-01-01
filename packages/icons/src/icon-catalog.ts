import { iconNames, type IconName } from "./icon-names";
import {
  referenceIconMap,
  type ReferenceIconName,
} from "./reference-icon-data";

export const iconCategories = [
  "Navigation",
  "Actions",
  "Transportation",
  "Communication",
  "Location",
  "People",
  "Status",
  "Safety",
  "Finance",
  "Time",
  "Devices",
  "Media",
  "Files",
  "Charts & data",
  "Text & layout",
  "Workflow",
  "Shapes & objects",
] as const;
export type IconCategory = (typeof iconCategories)[number];
export type IconCatalogEntry = {
  category: IconCategory;
  keywords: string[];
} & (
  { kind: "core"; name: IconName } | { kind: "named"; name: ReferenceIconName }
);

// First match wins, so specific meanings come before broad ones.
const rules: [IconCategory, RegExp][] = [
  [
    "Safety",
    /shield|^(square|user|file)?(un)?lock|^key01|security|anonymous|suspicious|^spam|risk|danger|identity|^id$|license/i,
  ],
  ["Transportation", /^car$|^route|trolley|deliverybox|^package|intransfer/i],
  ["Location", /map-pin|^location|^pin$|globe|building|factory|^door/i],
  ["Time", /clock|calendar|^time|stopwatch|schedul|reminder/i],
  ["Finance", /wallet|savings|tradeup|calculate/i],
  [
    "Communication",
    /message|chat|mail|^sent$|inbox|^phone$|^bell$|notification|conference|conversations|comments|quotedown/i,
  ],
  [
    "Charts & data",
    /chart(?!.*file)|analy|database|datarecovery|datahub|waterfall|^math|summation|cosine|xvariable|matrix|wavetriangle/i,
  ],
  [
    "Devices",
    /computer|smartphone|tablet|^tv|printer|camera|^mic|plugsocket|wifi|qrcode/i,
  ],
  [
    "Media",
    /^play|^pause|^stop$|^record|video|image|volume|^backward|^forward/i,
  ],
  [
    "Text & layout",
    /^text|align|layout|panel|column|row(down|up)?$|^deleterow|insertrow|table|gridview|list|bordertop|sorting|viewsidebar|pagenumber|spaces|merge$|strokeweight|coverpage/i,
  ],
  [
    "Files",
    /file|folder|^doc|pdf|excel|^word$|powerpoint|csv|xls|xml|txt|attachment|clipboard|note|book|library|draft|repository|googledocs|stationery|sitedocument|binddocument/i,
  ],
  [
    "Status",
    /^check$|checkmark|tick|alert|^info|cancelcircle|help|exception|pending|rejected|reviewed|approv|validation|^star$|^heart$|thumbs|crown|audit|quiz|withdrawn|settingdone/i,
  ],
  ["People", /user|departement|nerd|smile|drooling/i],
  [
    "Navigation",
    /arrow|chevron|^home|^menu|^more|dashboard|^link|unlink|logout/i,
  ],
  [
    "Actions",
    /search|^add|^plus|^minus|^x$|cancel|edit|delete|copy|share|download|upload|refresh|reload|undo|redo|filter|setting|cog|configuration|preference|slider|customize|^eye|^view|crop|rotate|flip|move|drag|cursor|tap|clean|paint|pen|quill|color|signature|esign|revise|shuffle|split|resize|scale|floppydisk|hold|insert|action|expand|shrink|easeinout|keyframes/i,
  ],
  [
    "Workflow",
    /workflow|hierarchy|flow|task|lifecycle|framework|structure|node|gateway|distribution|assignments|investigation|request|review|blockchain|entity|^ai|gemini|template|component|group|iops|icpv|apqr|status|story/i,
  ],
];
const synonyms: [RegExp, string[]][] = [
  [/delete|^x$|cancel/i, ["trash", "remove", "close", "bin"]],
  [/search/i, ["find", "magnifier"]],
  [/setting|cog|configuration|preference/i, ["gear", "options", "preferences"]],
  [/heart|star/i, ["favourite", "favorite", "like", "save", "rating"]],
  [/bell|notification/i, ["alert", "reminder"]],
  [/user|identity/i, ["person", "profile", "account"]],
  [/map-pin|location/i, ["address", "pickup", "place", "gps"]],
  [/^car$|route/i, ["ride", "trip", "vehicle", "drive", "journey"]],
  [/wallet|savings/i, ["money", "payment", "fare", "cost"]],
  [/shield|lock|security/i, ["secure", "verified", "privacy", "protect"]],
  [/eye|^view/i, ["show", "visible", "hide", "password"]],
  [/clock|time|stopwatch/i, ["schedule", "duration", "departure"]],
  [/calendar/i, ["date", "schedule", "booking"]],
  [/message|chat/i, ["conversation", "talk", "comment"]],
  [/phone/i, ["call", "contact", "mobile"]],
  [/plus|add/i, ["new", "create"]],
  [/check|tick/i, ["done", "success", "confirm"]],
  [/alert|danger|exception/i, ["warning", "error", "caution"]],
  [/home/i, ["house", "start"]],
  [/menu|more/i, ["hamburger", "overflow", "options"]],
  [/edit|pen/i, ["write", "pencil", "change"]],
  [/share|sent/i, ["send", "export"]],
];
const wordsOf = (name: string) =>
  name
    .replace(/Icon$/, "")
    .replace(/([a-z])([A-Z0-9])/g, "$1 $2")
    .toLowerCase()
    .split(/[\s-]+/)
    .filter((word) => word && !/^\d+$/.test(word));
function describe(name: string) {
  const base = name.replace(/Icon$/, "");
  return {
    category:
      rules.find(([, pattern]) => pattern.test(base))?.[0] ??
      ("Shapes & objects" as const),
    keywords: [
      ...new Set([
        ...wordsOf(name),
        ...synonyms.flatMap(([pattern, words]) =>
          pattern.test(base) ? words : [],
        ),
      ]),
    ],
  };
}
/** Searchable metadata for every public icon. Core glyphs come first. */
export function getIconCatalog(): IconCatalogEntry[] {
  return [
    ...iconNames.map((name) => ({
      kind: "core" as const,
      name,
      ...describe(name),
    })),
    ...(Object.keys(referenceIconMap) as ReferenceIconName[]).map((name) => ({
      kind: "named" as const,
      name,
      ...describe(name),
    })),
  ];
}
/** Every query word must match the name, a keyword or the category. */
export function searchIcons(
  catalog: readonly IconCatalogEntry[],
  query: string,
  category?: IconCategory,
): IconCatalogEntry[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return catalog.filter(
    (icon) =>
      (!category || icon.category === category) &&
      words.every(
        (word) =>
          icon.name.toLowerCase().includes(word) ||
          icon.category.toLowerCase().includes(word) ||
          icon.keywords.some((keyword) => keyword.startsWith(word)),
      ),
  );
}
/** Copyable import and JSX for one icon, using the public package entry. */
export function iconUsage(
  icon: Pick<IconCatalogEntry, "kind" | "name">,
  props: { size?: number; strokeWidth?: number } = {},
) {
  const attributes = Object.entries(props)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => ` ${key}={${value}}`)
    .join("");
  const symbol = icon.kind === "core" ? "Icon" : icon.name;
  return {
    importStatement: `import { ${symbol} } from "@orrb/pulse-icons";`,
    usage:
      icon.kind === "core"
        ? `<Icon name="${icon.name}"${attributes} />`
        : `<${icon.name}${attributes} />`,
  };
}
