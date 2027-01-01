// Fixtures, stories and guidance for atoms. PHOTO is replaced with a bundled image.
export const PHOTO = "data:image/pulse-photo";
const field = (label, value, extra = "") =>
  `{label:${JSON.stringify(label)},value:${JSON.stringify(value)},placeholder:"Enter a location",onChangeText:()=>undefined${extra}}`;
const choice = (label, description) =>
  `{label:${JSON.stringify(label)},description:${JSON.stringify(description)},checked:false,onChange:()=>undefined}`;
const action = (label, extra = "") =>
  `{label:${JSON.stringify(label)},onPress:()=>undefined${extra}}`;
export const atomFixtures = {
  Avatar: '{name:"Ananya Rao",size:"xlarge"}',
  Chip: action("Morning rides", ",selected:false"),
  FilterChip: action("Verified drivers", ",selected:true"),
  StatusBadge: '{label:"Confirmed",status:"active"}',
  StatusChip: '{label:"On the way",tone:"info"}',
  StatusIndicator: '{label:"Driver arriving",tone:"success"}',
  Status: '{label:"Completed",tone:"success"}',
  Marker: '{label:"Pickup point",selected:true}',
  Checkbox: choice(
    "Share ride updates",
    "Send live status to trusted contacts",
  ),
  RadioButton: choice("Morning commute", "Leaves at 8:15 AM"),
  Radio: choice("Morning commute", "Leaves at 8:15 AM"),
  Switch: choice("Ride reminders", "Notify me before pickup"),
  TextInput: field("Pickup location", "Cyber Towers"),
  TextField: field("Pickup location", "Cyber Towers"),
  Textbox: field("Pickup location", "Cyber Towers"),
  TextArea:
    '{label:"Pickup note",value:"Meet near the security booth.",placeholder:"Add a note",maxLength:120,showCount:true,onChangeText:()=>undefined}',
  PasswordInput:
    '{label:"Password",value:"commute-2027",onChangeText:()=>undefined}',
  OTPInput: '{label:"Verification code",value:"482",onChange:()=>undefined}',
  PINInput: '{label:"Pickup PIN",value:"48",onChange:()=>undefined}',
  Slider:
    '{label:"Detour distance",value:4,min:0,max:10,onChange:()=>undefined}',
  RangeSlider:
    '{label:"Fare per seat",value:[80,220],min:0,max:400,step:10,onChange:()=>undefined}',
  Counter: '{label:"Seats",value:2,min:1,max:4,onChange:()=>undefined}',
  CharacterCounter: '{value:"Meet near the security booth.",max:120}',
  LinearProgress: '{label:"Profile completion",value:64}',
  Loader: '{label:"Finding rides"}',
  Link: '{children:"View cancellation policy",onPress:()=>undefined}',
  Highlighter: '{text:"Cyber Towers · Gate 2",query:"towers"}',
  HighLighter: '{text:"Cyber Towers · Gate 2",query:"towers"}',
  FavoriteButton:
    '{label:"Save ride",selected:false,onSelectedChange:()=>undefined}',
  ActionButton: action("Message driver"),
  BackButton: action("Back"),
  CloseButton: action("Close"),
  ExtendedFloatingActionButton: action("Offer a ride"),
  FloatingActionButton:
    '{label:"Offer a ride",icon:copyIconNode,onPress:()=>undefined}',
  AdornmentButton:
    '{label:"Copy address",icon:copyIconNode,onPress:()=>undefined}',
  GradientButton: action("Book ride"),
  LoadingButton: action("Book ride", ",loading:true"),
  ToggleButton: action("Weekdays", ",selected:true"),
  ShareButton: '{label:"Share ride",message:"Your ride is ready"}',
  Icon: '{name:"search",size:28}',
  IconCatalogue: "{}",
};
export const atomExamples = {
  Avatar: [
    ["Profile image", { src: PHOTO }],
    ["Image kept at top", { src: PHOTO, imagePosition: "top" }],
    ["Failed image", { src: "data:image/png;base64,invalid" }],
    ["Icon fallback", { name: "" }],
    ["Verified", { verified: true }],
    ["Verified and online", { src: PHOTO, verified: true, status: "online" }],
    ["Long name", { name: "Dr. Ananya Lakshmi Venkataraman Rao" }],
    ["Hindi name", { name: "अनन्या राव" }],
    ["Custom color", { customColor: { bgColor: "#0F766E", color: "#FFFFFF" } }],
  ],
  Chip: [["Small", { size: "small" }]],
  TextInput: [
    ["Helper text", { helper: "Choose a safe place to wait" }],
    ["Validation error", { value: "", error: "Enter a pickup location" }],
    ["Required", { required: true }],
    ["Read only", { readOnly: true }],
    ["Character count", { showCount: true, maxLength: 40 }],
    ["Uncontrolled", { value: undefined, defaultValue: "Gachibowli" }],
  ],
  Slider: [
    ["Decimal steps", { value: 0.3, min: 0, max: 1, step: 0.1 }],
    ["Precise entry", { showStepper: true }],
    ["Uncontrolled", { value: undefined, defaultValue: 6 }],
  ],
  Counter: [
    ["At minimum", { value: 1 }],
    ["At maximum", { value: 4 }],
    ["Uncontrolled", { value: undefined, defaultValue: 2 }],
  ],
  Checkbox: [
    ["Mixed", { indeterminate: true }],
    ["Uncontrolled", { checked: undefined, defaultChecked: true }],
  ],
  RadioButton: [["Uncontrolled", { checked: undefined, defaultChecked: true }]],
  Switch: [["Uncontrolled", { checked: undefined, defaultChecked: true }]],
  LinearProgress: [
    ["Complete", { value: 100, tone: "success" }],
    ["Empty", { value: 0 }],
  ],
  Loader: [["Without label", { showLabel: false }]],
  Link: [["Disabled", { disabled: true }]],
};
export const atomGuidance = {
  Avatar: {
    overview:
      "Represents a person with a photo, initials or an icon, plus optional presence and verification.",
    usage:
      "Always pass name: it provides the initials and the label. A missing or failed image falls back without changing size. Use AvatarGroup for several people.",
    accessibility:
      "The name, verification and presence are announced together. With onPress the avatar is a button with a 48-point target.",
  },
  Chip: {
    usage:
      "Use for filters and compact choices. Add onRemove for removable values; omit onPress for a static label.",
    accessibility:
      "The chip and its remove action are separate, labelled buttons. Selection is announced.",
  },
  Slider: {
    usage:
      "Use value with onChange, or defaultValue. Set formatValue for units, and showStepper when an exact value matters.",
    accessibility:
      "Announced as an adjustable control. On web use arrow keys, Page Up/Down, Home and End.",
  },
  RangeSlider: {
    usage:
      "Pass a [lower, upper] pair. The thumbs share one track and cannot cross.",
    accessibility: "Each thumb is a separately labelled adjustable control.",
  },
  RadioButton: {
    usage:
      "Use inside RadioGroup when options are exclusive; the group owns the selected value.",
    accessibility: "Announces its label, selection and disabled state.",
  },
  Counter: {
    usage: "Use for small quantities such as seats. Bound it with min and max.",
    accessibility:
      "Both buttons include the label in their name, and value changes are announced.",
  },
  Icon: {
    usage:
      "Use for the core interface icons. For anything else import a named icon, such as Home01Icon, so only that icon is bundled.",
    accessibility:
      "Leave label unset for decorative icons. Set it only when the icon alone carries meaning. Use IconButton for actions.",
  },
  ReferenceIcon: {
    overview: "Renders any named icon chosen at runtime.",
    usage:
      "Prefer importing the named icon directly. This component bundles every icon because the name is only known at runtime.",
    accessibility:
      "Set label only when the icon is meaningful without nearby text.",
  },
  IconCatalogue: {
    overview:
      "Search every Pulse icon by name, keyword or category, then copy its import and usage.",
    usage: "",
    accessibility: "",
  },
};
const range = (min, max, step) => ({ type: "range", min, max, step });
/** Better inputs than the TypeScript type alone can suggest. */
export function atomControl(component, property) {
  const { name, type } = property;
  if (
    /^(icon|startIcon|endIcon|leading|trailing)$/.test(name) &&
    /ReactNode|ReactElement/.test(type)
  )
    return "icon";
  if (/^Date( \| undefined)?$/.test(type)) return "date";
  if (name === "strokeWidth") return range(0.5, 4, 0.25);
  if (name === "progress" && /Button/.test(component)) return range(0, 1, 0.05);
  if (name === "pressOpacity") return range(0, 1, 0.05);
  if (
    name === "size" &&
    ["Icon", "ReferenceIcon", "IconCatalogue"].includes(component)
  )
    return range(12, 64, 1);
  if (
    name === "value" &&
    ["LinearProgress", "Progressbar", "ProgressRing", "GaugeChart"].includes(
      component,
    )
  )
    return range(0, 100, 1);
  return undefined;
}
/** Older spellings still work in code but are not offered in Controls. */
export const aliasOptions = {
  variant: ["contained", "outlined", "text"],
  size: ["small", "medium", "large"],
};
