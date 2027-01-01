# ORRB Pulse motion system

Motion communicates a state change rather than decorating static content. It is implemented in the shared UI primitives and inherited by consuming ride screens and component aliases. Styles are theme-token driven in standard light, standard dark, glass light and glass dark.

| Pattern            | Shared component                                                                                                   | Behavior                                                                                                                                                                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Toggle Squash      | Switch, SwitchWithLabel, ToggleButton                                                                              | Thumb glides and briefly compresses on committed selection; toggle buttons settle without shifting layout.                                                                                                                                |
| Hold to Delete     | HoldToConfirmButton, destructive confirmation dialogs/actions, CRUD, swipe actions, ride cancellation confirmation | Linear progress over 750 ms by default; releasing early cancels. A deliberate completed hold confirms once. Screen-reader activation is an alternative. Emergency assistance and ordinary non-destructive actions remain immediate.       |
| Gliding Tab        | SegmentedControl, Tabs, ScrollableTabs, BottomNavigation, FloatingTabBar                                           | Single highlight glides between measured tab bounds; selected state and callback update immediately.                                                                                                                                      |
| Menu from Button   | ContextMenu, DropdownMenu, FloatingMenu, Select, Dropdown, MultiSelect                                             | Options disclose underneath the originating button, with measured height and an animated chevron. Selection closes single-select menus; multi-select supports Done. Explicit sheet and modal components retain their mobile presentation. |
| Skeleton Handoff   | Skeleton                                                                                                           | Supply `loading` and children to crossfade a reserved placeholder into loaded content. Existing standalone placeholders remain supported; reserve a suitable height for the expected content.                                             |
| Button to Progress | Button, LoadingButton, IconButton and their variants                                                               | A fixed-size button crossfades into loading feedback; optional `progress` (0–1) renders a determinate indicator. Duplicate presses are blocked until loading ends.                                                                        |
| Search Unroll      | SearchInput and Search alias                                                                                       | A normal search input has a gradual focus and clear affordance. Set `expandable` for compact-to-full-width expansion. Clear is configurable; controlled value, text callbacks and native keyboard behavior remain supported.              |
| Liquid Review Star | RatingInput                                                                                                        | Gold selection fills the star from bottom to top with a restrained settle; radio selection changes immediately and disabled ratings cannot be edited.                                                                                     |

## Timing

| Token  | Duration       | Usage                                                                   |
| ------ | -------------- | ----------------------------------------------------------------------- |
| Fast   | 120 ms         | Press, clear reveal, squash onset                                       |
| Normal | 200 ms         | Tab glide, menu reveal, skeleton handoff and state transitions          |
| Slow   | 280 ms         | Larger transitions where appropriate                                    |
| Hold   | 750 ms default | Intentional confirmation (independent of visual motion, minimum 400 ms) |

Shared easing is cubic-bezier(0.2, 0, 0, 1). A hold uses linear timing so its feedback matches elapsed interaction time. Animations interrupt and retarget rather than queuing. Transforms and opacity are used when possible; measured height, width, and clipping use layout-driven animation only where necessary. No endless decorative shimmer or unsolicited bounce.

The OS reduced-motion preference is respected, unless the consumer overrides it through PulseThemeProvider. State, accessibility and callbacks are not delayed by decorative motion; reduced motion bypasses transition interpolation but retains the intentional destructive hold duration. A reduced-motion loading button presents static feedback. Native modal animation timing remains platform controlled.

Storybook: **Foundations / Motion / Interaction examples** contains eight individually interactive named pattern stories, plus the general transition example. Component-specific docs expose supported props and concise usage.

Drag, pinch, crop, media playback and scroll follow direct manipulation. Physical-device frame-rate, keyboard, and screen-reader testing remain required; static content intentionally does not animate.
