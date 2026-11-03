# @walidsj/react-ui

A customizable React design system built with Base UI, TypeScript, and
Tailwind CSS v4.

> Status: early development. Public APIs and visual tokens may change
> before `1.0.0`.

## Features

-   Typed React components with native prop and ref forwarding.
-   Base UI primitives for interactive behavior where appropriate.
-   Custom visual styling with Tailwind CSS v4.
-   Semantic design tokens with light and dark themes.
-   Compiled stylesheet distributed with the npm package.
-   ESM output with TypeScript declarations and tree-shaking support.

## Installation

``` bash
npm install @walidsj/react-ui
```

Requires React 19. The package is ESM-only.

## Usage

Import the compiled stylesheet once, then use components from the package
root. `InputGroup` and `InputGroup.Addon` place optional prefix/suffix content
beside an `Input`; unlabeled addons are decorative. `Container` centers content
within a responsive maximum width:

``` tsx
import { Badge, Button, Card, Input, Label, Separator, Textarea } from "@walidsj/react-ui";
import "@walidsj/react-ui/style.css";

export function Example() {
  return (
    <div style={{ display: "grid", gap: "1rem", maxWidth: "24rem" }}>
      <Label htmlFor="name">Full name</Label>
      <Input id="name" placeholder="Full name" />
      <Textarea aria-label="Notes" placeholder="Notes" size="lg" />
      <Card><div style={{ padding: "1.5rem" }}>Account overview</div></Card>
      <Badge variant="success">Active</Badge>
      <Separator />
      <Button variant="primary" size="md">
        Save changes
      </Button>
    </div>
  );
}
```

Components can also be imported individually:

``` tsx
import { Button } from "@walidsj/react-ui/components/button";
import { Input } from "@walidsj/react-ui/components/input";
import { Textarea } from "@walidsj/react-ui/components/textarea";
```

## Components

### Label, Badge, Card, and Separator

The package also exports `Label`, `Badge`, `Separator`, and composable card
parts: `Card`, `Card.Header`, `Card.Title`, `Card.Description`, `Card.Content`,
and `Card.Footer`. Badge variants are `default`, `secondary`, `outline`,
`accent`, `success`, `warning`, and `danger`. `Separator` uses Base UI's
separator primitive and accepts `horizontal` or `vertical` orientation.

### Tabs, Dialog, Dropdown Menu, and Tooltip

These components use Base UI for keyboard and focus behavior. Compose their
parts as needed:

``` tsx
import { Tabs } from "@walidsj/react-ui";

<Tabs defaultValue="account">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="security">Security</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="account">Account settings</Tabs.Content>
  <Tabs.Content value="security">Security settings</Tabs.Content>
</Tabs>
```

`Dialog.Content` should include a `Dialog.Title` for an accessible name.
`Tooltip` instances should be wrapped in `Tooltip.Provider`.

### More controls and layout components

`Switch` and `Checkbox` are Base UI-backed controls. `Select` is composed
from `Select`, `Select.Trigger`, `Select.Value`, `Select.Content`, and
`Select.Item`. `Accordion` is composed from `Accordion.Item`,
`Accordion.Trigger`, and `Accordion.Content`. `Avatar` supports `Avatar.Image`
and should always include an `Avatar.Fallback`. `AvatarGroup` overlaps avatars
and can include `AvatarGroup.Count` to indicate additional members.

For data and feedback, the package exports composable semantic table parts
(`Table`, `Table.Header`, `Table.Body`, `Table.Row`, `Table.Head`, `Table.Cell`,
`Table.Footer`, and `Table.Caption`), Base UI-backed `Progress`, `Skeleton`
for loading placeholders, and `Alert` with `default`, `danger`, `success`,
and `warning` variants.

Additional navigation and choice components include `Popover`,
`RadioGroup`/`RadioGroup.Item`, `ToggleGroup`/`ToggleGroup.Item`, and semantic
breadcrumb parts (`Breadcrumb`, `Breadcrumb.List`, `Breadcrumb.Item`,
`Breadcrumb.Link`, `Breadcrumb.Page`, and `Breadcrumb.Separator`).

Form composition also includes Base UI `Field` parts (`Field.Label`,
`Field.Description`, and `Field.Error`), `Slider`, `NumberField` with its group,
input and increment/decrement controls, and `Collapsible` with trigger and
content parts.

`Combobox` provides a searchable selection built on Base UI. Pass an `items`
collection to the root, then compose `Combobox.InputGroup`, `Combobox.Input`,
`Combobox.Content`, and `Combobox.Item`. `Meter` is a non-interactive value
display with `primary`, `success`, `warning`, and `danger` variants. `Toolbar`
provides keyboard-navigable action groups, while `ContextMenu` provides
right-click actions. `OTPField` composes one `OTPField.Input` per code slot and
supports Base UI's native paste and keyboard behavior.

The OTP root requires `length` (the number of code slots); use
`OTPField.Separator` only for visual grouping and do not count it as a slot.

`Autocomplete` suggests matching values while allowing free-form input. Its
object values can provide `label` and `value`; otherwise configure
`itemToStringValue` to produce the input text.
`Fieldset` groups related fields under an accessible legend. `Menubar` is for
application-level menus; `NavigationMenu` is for site navigation with linked
content panels. Both use Base UI keyboard and focus behavior.

`CheckboxGroup` shares selected values across a set of native-style checkboxes.
`PreviewCard` reveals link context on hover or keyboard focus. `Drawer` is a
swipe-dismissible bottom panel; use `Drawer.Title` and `Drawer.Description` to
provide its accessible name and description.

`Toggle` is a standalone two-state button. `Form` wraps Base UI's native form
and supports `onFormSubmit`, external `errors`, and `validationMode`; compose
it with `Field` and the other form controls for field-level validation.
`Radio` provides a standalone single-choice control; use `RadioGroup` when
several radio options share one value and keyboard navigation context.
`AspectRatio` reserves a stable content frame (16:9 by default) for images,
video, and other responsive media.
`Kbd` styles the native `<kbd>` element for semantic keyboard shortcut labels.
`Empty`, `Empty.Title`, and `Empty.Description` compose a clear no-content
message; place an action such as a `Button` inside `Empty` when users can
create or recover content.
`InlineCode` styles short code fragments within prose; use a preformatted
code block for multiline examples.
`Spinner` indicates ongoing work, supports `sm`, `md`, and `lg` sizes, and
uses its `label` prop as the accessible status name.
`ButtonGroup` groups related actions under one accessible group name and
supports horizontal (default) or vertical orientation.
`VisuallyHidden` keeps helper text available to assistive technology; set
`focusable` for content such as a keyboard-revealed skip link.
`Sidebar` provides composable navigation layout parts. The mobile overlay,
collapse state, and route selection remain under application control; use
`aria-current="page"` on the active `Sidebar.MenuButton` link.
`IconButton` reuses the standard button variants with square sizing and
requires an `aria-label` for its icon-only content.
`Link` styles a native anchor and preserves browser navigation behavior; use
your router's link component when client-side routing is required.
`DescriptionList`, `DescriptionList.Term`, and `DescriptionList.Details` provide
semantic label/value pairs for record details and summaries.
`StatusIndicator` pairs a colored dot with a visible label using `default`,
`success`, `warning`, or `danger` variants.

Overlays include `AlertDialog` (with `AlertDialog.Header`, `AlertDialog.Footer`,
`AlertDialog.Cancel`, and `AlertDialog.Action`) and `Sheet` with `right`, `left`,
`top`, and `bottom` sides. `ScrollArea` adds themed scrollbars around a native
scroll container. `Pagination` is composed from `Pagination.Content`,
`Pagination.Item`, `Pagination.Link`, `Pagination.Previous`, `Pagination.Next`, and
`Pagination.Ellipsis`.

Notifications use Base UI toast primitives. Wrap the application in
`ToastProvider`, render `Toaster` once, and call `useToastManager` from a
descendant component:

```tsx
import {
  Button,
  Toaster,
  ToastProvider,
  useToastManager,
} from "@walidsj/react-ui";

function SaveButton() {
  const { add } = useToastManager();

  return (
    <Button
      onClick={() =>
        add({
          title: "Changes saved",
          description: "Your settings are up to date.",
        })
      }
    >
      Save changes
    </Button>
  );
}

export function App() {
  return (
    <ToastProvider>
      <SaveButton />
      <Toaster />
    </ToastProvider>
  );
}
```

### Button

Renders a native `<button>`, defaults to `type="button"`, and forwards
native button props and refs.

| Prop        | Type                                                       | Default     |
| ----------- | ---------------------------------------------------------- | ----------- |
| `variant`   | `primary \| secondary \| outline \| ghost \| danger`       | `primary`   |
| `size`      | `sm \| md \| lg`                                           | `md`        |
| `type`      | Native button type                                         | `button`    |
| `disabled`  | `boolean`                                                  | `false`     |
| `className` | `string`                                                   | —           |

Icon-only buttons must receive an accessible name from the consumer,
for example `aria-label`.

### Input

Renders a native `<input>` and forwards native input props and refs.

| Prop        | Type      | Default |
| ----------- | --------- | ------- |
| `invalid`   | `boolean` | `false` |
| `size`      | `sm \| md \| lg` | `md` |
| `className` | `string`  | —       |

`invalid` sets `aria-invalid="true"` and applies error styling. A
consumer-provided `aria-invalid` value is preserved when `invalid` is
not set. Labels, descriptions, and error messages are composed by the
consumer.

`size` controls the input height and horizontal padding:

- `sm`: compact control (`h-8`)
- `md`: default control (`h-10`)
- `lg`: larger control (`h-12`)

### Textarea

Renders a native `<textarea>` and forwards native textarea props and refs.

| Prop        | Type             | Default |
| ----------- | ---------------- | ------- |
| `invalid`   | `boolean`        | `false` |
| `size`      | `sm \| md \| lg` | `md`    |
| `className` | `string`         | —       |

`invalid` sets `aria-invalid="true"` and applies error styling. A
consumer-provided `aria-invalid` value is preserved when `invalid` is not set.
Labels, descriptions, and error messages are composed by the consumer.

`size` controls the minimum height and horizontal padding:

- `sm`: compact textarea (`min-h-16`)
- `md`: default textarea (`min-h-20`)
- `lg`: larger textarea (`min-h-28`)

Both form controls merge `className` with their internal classes using the
`cn` package. Consumers do not need to install `clsx` or `tailwind-merge`.

Internal control glyphs (select chevrons, item checkmarks, clear/close
buttons, pagination arrows, numeric steppers, accordion chevrons) use
`@tabler/icons-react`, which ships as a runtime dependency of this package.
Consumers do not need to install it separately.

## Migration

Compound parts moved from flat exports (`CardTitle`) to object namespaces
(`Card.Title`). Import only the namespace root, then use its properties:

``` tsx
// Before (removed)
import { Card, CardTitle } from "@walidsj/react-ui";
<Card><CardTitle>Account</CardTitle></Card>

// After
import { Card } from "@walidsj/react-ui";
<Card><Card.Title>Account</Card.Title></Card>
```

## Styling

The package ships a precompiled stylesheet at
`@walidsj/react-ui/style.css`. Consumers do not need Tailwind or a Tailwind
configuration to compile the library's CSS.

The stylesheet includes only the utilities used by the published
components and the semantic theme tokens. It intentionally does not
include Tailwind Preflight, and it does not set the host application's
global background, text color, or font family. Component typography uses a
Geist-first font stack; load Geist Sans/Mono in the consuming app for exact
typeface matching. The default palette and materials follow Geist's neutral,
high-contrast direction with blue focus accents.

### Theme tokens

Override these variables on a wrapping element to customize the theme:

| Token                        | Purpose                     |
| ---------------------------- | --------------------------- |
| `--ui-background`            | Main component surface      |
| `--ui-foreground`            | Main text                   |
| `--ui-primary`               | Primary action surface      |
| `--ui-primary-foreground`    | Text on primary surface     |
| `--ui-secondary`             | Secondary surface           |
| `--ui-secondary-foreground`  | Text on secondary surface   |
| `--ui-muted`                 | Subtle surface              |
| `--ui-muted-foreground`      | Secondary text              |
| `--ui-border`                | Default border              |
| `--ui-ring`                  | Focus ring                  |
| `--ui-danger`                | Destructive action surface  |
| `--ui-danger-foreground`     | Text on destructive surface |
| `--ui-radius-sm`             | Small radius                |
| `--ui-radius-md`             | Medium radius               |
| `--ui-radius-lg`             | Large radius                |

``` css
.brand-theme {
    --ui-primary: #0070f3;
    --ui-primary-foreground: #ffffff;
    --ui-ring: #0070f3;
    --ui-radius-md: 0.25rem;
}
```

### Dark mode

Apply the `dark` class to any ancestor of the components:

``` tsx
<div className="dark">
    <Button>Dark theme button</Button>
</div>
```

## Development

This repository uses Bun for dependency management and development
scripts.

Run the interactive component documentation locally with:

``` bash
bun run docs
```

Then open the local URL printed by Vite. The docs live in `docs/` and are
not included in the published component bundle.

``` bash
bun install
bun run typecheck
bun run lint
bun run test
bun run build
npm pack --dry-run
```

`bun run dev` watches the library build. `bun run test:watch` runs
Vitest in watch mode.

## Documentation

-   Product requirements: `PRD.md`
-   Design tokens and component rules: `DESIGN.md`
-   Architecture: `ARCHITECTURE.md`
-   Testing: `TESTING.md`
-   Contributing: `CONTRIBUTING.md`
-   Release: `RELEASE.md`
-   Agent instructions: `AGENTS.md`
-   Security: `SECURITY.md`

## License

MIT. See `LICENSE`.
# walid-ui
