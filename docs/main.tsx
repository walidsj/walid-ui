import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
    BrowserRouter,
    NavLink,
    Link as RouterLink,
    matchPath,
    useLocation,
    useNavigate,
} from 'react-router-dom'
import {
    Accordion,
    Alert,
    AlertDialog,
    AspectRatio,
    Autocomplete,
    Avatar,
    AvatarGroup,
    Badge,
    Breadcrumb,
    Button,
    ButtonGroup,
    Card,
    Checkbox,
    CheckboxGroup,
    Collapsible,
    Combobox,
    Container,
    ContextMenu,
    DescriptionList,
    Dialog,
    Drawer,
    DropdownMenu,
    Empty,
    Field,
    Fieldset,
    Form,
    IconButton,
    InlineCode,
    Input,
    InputGroup,
    Kbd,
    Label,
    Link,
    Menubar,
    Meter,
    NavigationMenu,
    NumberField,
    OTPField,
    Pagination,
    Popover,
    PreviewCard,
    Progress,
    Radio,
    RadioGroup,
    ScrollArea,
    Select,
    Separator,
    Sheet,
    Sidebar,
    Skeleton,
    Slider,
    Spinner,
    StatusIndicator,
    Switch,
    Table,
    Tabs,
    Textarea,
    ToastProvider,
    Toaster,
    Toggle,
    ToggleGroup,
    Toolbar,
    Tooltip,
    VisuallyHidden,
    useToastManager,
} from '../src'
import './styles.css'

const sections = [
	{ id: 'getting-started', name: 'Getting started' },
	{ id: 'button', name: 'Button' },
	{ id: 'input', name: 'Input' },
	{ id: 'input-group', name: 'Input group' },
	{ id: 'textarea', name: 'Textarea' },
	{ id: 'label', name: 'Label' },
	{ id: 'badge', name: 'Badge' },
	{ id: 'card', name: 'Card' },
	{ id: 'separator', name: 'Separator' },
	{ id: 'tabs', name: 'Tabs' },
	{ id: 'dialog', name: 'Dialog' },
	{ id: 'dropdown-menu', name: 'Dropdown menu' },
	{ id: 'tooltip', name: 'Tooltip' },
	{ id: 'checkbox', name: 'Checkbox' },
	{ id: 'switch', name: 'Switch' },
	{ id: 'select', name: 'Select' },
	{ id: 'accordion', name: 'Accordion' },
	{ id: 'avatar', name: 'Avatar' },
	{ id: 'table', name: 'Table' },
	{ id: 'progress', name: 'Progress' },
	{ id: 'skeleton', name: 'Skeleton' },
	{ id: 'alert', name: 'Alert' },
	{ id: 'popover', name: 'Popover' },
	{ id: 'radio-group', name: 'Radio group' },
	{ id: 'toggle-group', name: 'Toggle group' },
	{ id: 'breadcrumb', name: 'Breadcrumb' },
	{ id: 'field', name: 'Field' },
	{ id: 'slider', name: 'Slider' },
	{ id: 'number-field', name: 'Number field' },
	{ id: 'collapsible', name: 'Collapsible' },
	{ id: 'alert-dialog', name: 'Alert dialog' },
	{ id: 'sheet', name: 'Sheet' },
	{ id: 'scroll-area', name: 'Scroll area' },
	{ id: 'toast', name: 'Toast' },
	{ id: 'pagination', name: 'Pagination' },
	{ id: 'combobox', name: 'Combobox' },
	{ id: 'meter', name: 'Meter' },
	{ id: 'toolbar', name: 'Toolbar' },
	{ id: 'context-menu', name: 'Context menu' },
	{ id: 'otp-field', name: 'OTP field' },
	{ id: 'autocomplete', name: 'Autocomplete' },
	{ id: 'fieldset', name: 'Fieldset' },
	{ id: 'menubar', name: 'Menubar' },
	{ id: 'navigation-menu', name: 'Navigation menu' },
	{ id: 'checkbox-group', name: 'Checkbox group' },
	{ id: 'preview-card', name: 'Preview card' },
	{ id: 'drawer', name: 'Drawer' },
	{ id: 'toggle', name: 'Toggle' },
	{ id: 'form', name: 'Form' },
	{ id: 'container', name: 'Container' },
	{ id: 'radio', name: 'Radio' },
	{ id: 'aspect-ratio', name: 'Aspect ratio' },
	{ id: 'kbd', name: 'Keyboard key' },
	{ id: 'empty', name: 'Empty state' },
	{ id: 'inline-code', name: 'Inline code' },
	{ id: 'spinner', name: 'Spinner' },
	{ id: 'button-group', name: 'Button group' },
	{ id: 'visually-hidden', name: 'Visually hidden' },
	{ id: 'sidebar', name: 'Sidebar' },
	{ id: 'icon-button', name: 'Icon button' },
	{ id: 'link', name: 'Link' },
	{ id: 'description-list', name: 'Description list' },
	{ id: 'status-indicator', name: 'Status indicator' },
]

const componentSections = sections.filter((item) => item.id !== 'getting-started')
const RouteContext = createContext('getting-started')

function routeFromPath(pathname: string) {
	const match = matchPath('/components/:id', pathname)
	const id = match?.params.id
	if (id && componentSections.some((item) => item.id === id)) return id
	return 'getting-started'
}

function hrefFor(id: string) {
	return id === 'getting-started' ? '/' : `/components/${id}`
}

function ComponentSection({
	id,
	name,
	description,
	children,
	code,
}: {
	id: string
	name: string
	description: string
	children: React.ReactNode
	code: string
}) {
	const route = useContext(RouteContext)
	const [copied, setCopied] = useState(false)

	if (route !== id) return null

	async function copyCode() {
		try {
			await navigator.clipboard.writeText(code)
			setCopied(true)
			window.setTimeout(() => setCopied(false), 1600)
		} catch {
			setCopied(false)
		}
	}

	return (
		<section
			className="component-section"
			id={id}>
			<div className="section-heading">
				<p className="eyebrow">Component</p>
				<h2>{name}</h2>
				<p className="section-description">{description}</p>
			</div>
			<div className="preview">{children}</div>
			<div className="code-wrap">
				<pre className="code">
					<code>{code}</code>
				</pre>
				<button
					className="copy-code"
					type="button"
					onClick={copyCode}
					aria-label={`Copy ${name} example`}>
					{copied ? 'Copied' : 'Copy'}
				</button>
			</div>
		</section>
	)
}

function PageNavigation({ route }: { route: string }) {
	const index = componentSections.findIndex((item) => item.id === route)
	const previous = index > 0 ? componentSections[index - 1] : undefined
	const next =
		index >= 0 && index < componentSections.length - 1
			? componentSections[index + 1]
			: undefined

	if (!previous && !next) return null

	return (
		<nav
			className="page-nav"
			aria-label="Component page navigation">
			{previous ? (
				<RouterLink
					className="page-nav-link"
					to={hrefFor(previous.id)}>
					<span>← Previous</span>
					<strong>{previous.name}</strong>
				</RouterLink>
			) : (
				<span />
			)}
			{next ? (
				<RouterLink
					className="page-nav-link page-nav-next"
					to={hrefFor(next.id)}>
					<span>Next →</span>
					<strong>{next.name}</strong>
				</RouterLink>
			) : null}
		</nav>
	)
}

function GuideCode({ code, label }: { code: string; label: string }) {
	const [copied, setCopied] = useState(false)
	async function copyCode() {
		try {
			await navigator.clipboard.writeText(code)
			setCopied(true)
			window.setTimeout(() => setCopied(false), 1600)
		} catch {
			setCopied(false)
		}
	}

	return (
		<div className="code-wrap guide-code">
			<pre className="code">
				<code>{code}</code>
			</pre>
			<button
				className="copy-code"
				type="button"
				onClick={copyCode}
				aria-label={`Copy ${label}`}>
				{copied ? 'Copied' : 'Copy'}
			</button>
		</div>
	)
}

function ToastDemo() {
	const { add, close } = useToastManager()

	function showToast() {
		const id = add({
			title: 'Changes saved',
			description: 'Your workspace settings are up to date.',
			actionProps: { children: 'Undo', onClick: () => close(id) },
		})
	}

	return <Button onClick={showToast}>Show toast</Button>
}

function Docs() {
	const location = useLocation()
	const navigate = useNavigate()
	const route = routeFromPath(location.pathname)
	const [dark, setDark] = useState(() => {
		try {
			return localStorage.getItem('walidui-docs-theme') === 'dark'
		} catch {
			return false
		}
	})
	const [query, setQuery] = useState('')
	const filteredSections = useMemo(
		() =>
			componentSections.filter((item) =>
				item.name.toLowerCase().includes(query.toLowerCase()),
			),
		[query],
	)
	const activeSection = sections.find((item) => item.id === route)

	useEffect(() => {
		window.scrollTo(0, 0)
		setQuery('')
		document.title =
			route === 'getting-started'
				? 'Walid UI — Component documentation'
				: `${activeSection?.name ?? 'Component'} — walidui docs`
	}, [route, activeSection])

	return (
		<div className={`docs-shell${dark ? 'dark' : ''}`}>
			<Toaster />
			<aside className="sidebar">
				<RouterLink
					className="brand"
					to="/">
					<span className="brand-mark">w.</span>
					<span>
						walid<span className="brand-light">ui</span>
						<small>COMPONENT LIBRARY</small>
					</span>
				</RouterLink>
				<label className="search-wrap">
					<span aria-hidden="true">⌕</span>
					<input
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder="Search components…"
						aria-label="Search components"
					/>
					<kbd>/</kbd>
				</label>
				<nav aria-label="Documentation navigation">
					<NavLink
						className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
						end
						to="/">
						Getting started
					</NavLink>
					<div className="nav-label nav-label-spaced">
						COMPONENTS <span>{componentSections.length}</span>
					</div>
					{filteredSections.map((item) => (
						<NavLink
							key={item.id}
							className={({ isActive }) =>
								isActive ? 'nav-item active' : 'nav-item'
							}
							to={hrefFor(item.id)}>
							{item.name}
						</NavLink>
					))}
					{filteredSections.length === 0 && (
						<p className="no-results">No matching components.</p>
					)}
				</nav>
				<div className="sidebar-bottom">
					<span>Built with</span>
					<strong>Base UI</strong>
					<span className="version">v0.3.0</span>
				</div>
			</aside>

			<main className="main-area">
				<header className="topbar">
					<div className="crumb">
						<RouterLink to="/">walidui</RouterLink> <span>/</span>{' '}
						{route === 'getting-started' ? (
							<b>Documentation</b>
						) : (
							<>
								<RouterLink to="/">Components</RouterLink> <span>/</span>{' '}
								<b>{activeSection?.name}</b>
							</>
						)}
					</div>
					<button
						className="theme-toggle"
						onClick={() =>
							setDark((value) => {
								const next = !value
								try {
									localStorage.setItem(
										'walidui-docs-theme',
										next ? 'dark' : 'light',
									)
								} catch {
									/* storage may be unavailable */
								}
								return next
							})
						}
						aria-label={dark ? 'Enable light theme' : 'Enable dark theme'}>
						{dark ? '☼' : '◐'}
						<span>{dark ? 'Light' : 'Dark'}</span>
					</button>
				</header>
				<div className="content">
					{route === 'getting-started' && (
						<section
							className="intro"
							id="getting-started">
							<h1>
								Components to
								<br />
								build <em>faster.</em>
							</h1>
							<p>
								Explore consistent, accessible, production-ready UI patterns for
								React apps.
							</p>
							<div className="intro-meta">
								<span>{componentSections.length} components</span>
								<span>Base UI</span>
								<span>Tailwind CSS 4</span>
							</div>
							<div className="intro-actions">
								<Button onClick={() => navigate('/components/button')}>
									Browse components
								</Button>
							</div>
							<div className="guide">
								<div className="guide-head">
									<h2>Getting started</h2>
									<p>
										Install the package, import the stylesheet, then use
										components from the package root.
									</p>
								</div>
								<div>
									<ol className="guide-steps">
										<li>
											<div className="guide-step-head">
												<span className="guide-num">1</span>
												<h3>Install the package</h3>
											</div>
											<p>Requires React 19. This package is ESM-only.</p>
											<GuideCode
												label="install command"
												code={'npm install @walidsj/react-ui'}
											/>
										</li>
										<li>
											<div className="guide-step-head">
												<span className="guide-num">2</span>
												<h3>Import the stylesheet</h3>
											</div>
											<p>
												Import once at your app entry. No Tailwind setup or
												extra config is needed to compile the library CSS.
											</p>
											<GuideCode
												label="stylesheet import"
												code={'import "@walidsj/react-ui/style.css";'}
											/>
										</li>
										<li>
											<div className="guide-step-head">
												<span className="guide-num">3</span>
												<h3>Use components</h3>
											</div>
											<p>
												Import from the package root, or per component for
												more granular tree-shaking.
											</p>
											<GuideCode
												label="usage example"
												code={
													'import { Button, Input, Label } from "@walidsj/react-ui";\nimport "@walidsj/react-ui/style.css";\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="name">Full name</Label>\n      <Input id="name" placeholder="Full name" />\n      <Button>Save changes</Button>\n    </div>\n  );\n}'
												}
											/>
											<GuideCode
												label="per-component imports"
												code={
													'import { Button } from "@walidsj/react-ui/components/button";\nimport { Input } from "@walidsj/react-ui/components/input";'
												}
											/>
										</li>
										<li>
											<div className="guide-step-head">
												<span className="guide-num">4</span>
												<h3>Enable dark mode (optional)</h3>
											</div>
											<p>
												Apply the <InlineCode>dark</InlineCode> class to a
												component ancestor.
											</p>
											<GuideCode
												label="contoh dark mode"
												code={
													'<div className="dark">\n  <Button>Dark theme button</Button>\n</div>'
												}
											/>
										</li>
									</ol>
									<p className="guide-note">
										Internal control icons (chevrons, checkmarks, close buttons)
										use <InlineCode>@tabler/icons-react</InlineCode> as a
										runtime dependency — consumers don't need to install it
										separately.
									</p>
								</div>
							</div>
						</section>
					)}

					{route !== 'getting-started' && (
						<RouteContext.Provider value={route}>
							<ComponentSection
								id="button"
								name="Button"
								description="Clear actions with size and emphasis options."
								code={
									'<Button>Continue</Button>\n<Button variant="outline">Cancel</Button>\n<Button variant="danger">Delete</Button>'
								}>
								<div className="demo-row">
									<Button>Continue</Button>
									<Button variant="secondary">Secondary</Button>
									<Button variant="outline">Outline</Button>
									<Button variant="ghost">Ghost</Button>
									<Button variant="danger">Delete</Button>
								</div>
								<Separator className="preview-divider" />
								<div className="demo-row">
									<Button size="sm">Small</Button>
									<Button size="md">Default</Button>
									<Button size="lg">Large</Button>
									<Button disabled>Disabled</Button>
								</div>
							</ComponentSection>

							<ComponentSection
								id="input"
								name="Input"
								description="Text control with default, disabled, and invalid states."
								code={
									'<Label htmlFor="email">Email address</Label>\n<Input id="email" type="email" placeholder="you@example.com" />'
								}>
								<div className="form-demo">
									<div className="field-demo">
										<Label htmlFor="demo-email">Email address</Label>
										<Input
											id="demo-email"
											type="email"
											placeholder="you@example.com"
										/>
									</div>
									<div className="field-demo">
										<Label htmlFor="demo-disabled">Disabled</Label>
										<Input
											id="demo-disabled"
											disabled
											placeholder="Not editable"
										/>
									</div>
									<div className="field-demo">
										<Label htmlFor="demo-invalid">Invalid state</Label>
										<Input
											id="demo-invalid"
											invalid
											placeholder="Check this value"
										/>
									</div>
								</div>
							</ComponentSection>
							<ComponentSection
								id="input-group"
								name="Input group"
								description="Combine an input with an optional text prefix or suffix."
								code={
									'<InputGroup>\n  <InputGroup.Addon>https://</InputGroup.Addon>\n  <Input aria-label="Website address" placeholder="example.com" />\n  <InputGroup.Addon>.com</InputGroup.Addon>\n</InputGroup>'
								}>
								<div className="input-group-demo">
									<InputGroup>
										<InputGroup.Addon>https://</InputGroup.Addon>
										<Input
											aria-label="Website address"
											placeholder="example.com"
										/>
										<InputGroup.Addon>.com</InputGroup.Addon>
									</InputGroup>
								</div>
							</ComponentSection>

							<ComponentSection
								id="textarea"
								name="Textarea"
								description="Space for long answers with resizable height."
								code={'<Textarea placeholder="Write your notes..." />'}>
								<div className="field-demo textarea-demo">
									<Label htmlFor="demo-notes">Notes</Label>
									<Textarea
										id="demo-notes"
										placeholder="Write your notes..."
									/>
								</div>
							</ComponentSection>

							<ComponentSection
								id="label"
								name="Label"
								description="Label semantically associated with a form control."
								code={
									'<Label htmlFor="company">Company name</Label>\n<Input id="company" />'
								}>
								<div className="field-demo label-demo">
									<Label htmlFor="demo-company">Company name</Label>
									<Input
										id="demo-company"
										placeholder="Acme Inc."
									/>
								</div>
							</ComponentSection>

							<ComponentSection
								id="badge"
								name="Badge"
								description="Compact status marker with semantic variants."
								code={
									'<Badge variant="success">Active</Badge>\n<Badge variant="warning">Pending</Badge>'
								}>
								<div className="demo-row">
									<Badge>New</Badge>
									<Badge variant="secondary">Draft</Badge>
									<Badge variant="outline">Archived</Badge>
									<Badge variant="accent">Featured</Badge>
									<Badge variant="success">Active</Badge>
									<Badge variant="warning">Pending</Badge>
									<Badge variant="danger">Overdue</Badge>
								</div>
							</ComponentSection>

							<ComponentSection
								id="card"
								name="Card"
								description="Flexible surface for grouping related content."
								code={
									'<Card>\n  <Card.Header>\n    <Card.Title>Workspace</Card.Title>\n    <Card.Description>Manage your team.</Card.Description>\n  </Card.Header>\n  <Card.Content>12 members</Card.Content>\n</Card>'
								}>
								<Card className="demo-card">
									<Card.Header>
										<Card.Title>Workspace</Card.Title>
										<Card.Description>
											Manage your team and billing.
										</Card.Description>
									</Card.Header>
									<Card.Content>
										<div className="member-line">
											<span className="avatar-stack">
												<i>AW</i>
												<i>MK</i>
												<i>JL</i>
											</span>
											<span>12 members</span>
										</div>
									</Card.Content>
									<Card.Footer>
										<Button
											variant="outline"
											size="sm">
											Manage workspace
										</Button>
									</Card.Footer>
								</Card>
							</ComponentSection>

							<ComponentSection
								id="separator"
								name="Separator"
								description="Horizontal or vertical divider to structure content."
								code={
									'<div>General settings</div>\n<Separator />\n<div>Team members</div>'
								}>
								<div className="separator-demo">
									<span>General settings</span>
									<Separator />
									<span>Team members</span>
									<Separator
										orientation="vertical"
										className="vertical-separator"
									/>
									<span>Billing</span>
								</div>
							</ComponentSection>
							<ComponentSection
								id="tabs"
								name="Tabs"
								description="Switch between related panels."
								code={
									'<Tabs defaultValue="account">\n  <Tabs.List>\n    <Tabs.Trigger value="account">Account</Tabs.Trigger>\n    <Tabs.Trigger value="security">Security</Tabs.Trigger>\n  </Tabs.List>\n  <Tabs.Content value="account">Account settings</Tabs.Content>\n</Tabs>'
								}>
								<Tabs defaultValue="account">
									<Tabs.List>
										<Tabs.Trigger value="account">Account</Tabs.Trigger>
										<Tabs.Trigger value="security">Security</Tabs.Trigger>
										<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
									</Tabs.List>
									<Tabs.Content value="account">
										Update your personal profile and preferences.
									</Tabs.Content>
									<Tabs.Content value="security">
										Manage password and sign-in options.
									</Tabs.Content>
									<Tabs.Content value="billing">
										View plans, invoices, and payment methods.
									</Tabs.Content>
								</Tabs>
							</ComponentSection>
							<ComponentSection
								id="dialog"
								name="Dialog"
								description="Modal dialog with focus management and keyboard behavior from Base UI."
								code={
									'<Dialog>\n  <Dialog.Trigger>Open dialog</Dialog.Trigger>\n  <Dialog.Content>\n    <Dialog.Title>Confirm changes</Dialog.Title>\n    <Dialog.Description>Your changes will be saved.</Dialog.Description>\n  </Dialog.Content>\n</Dialog>'
								}>
								<Dialog>
									<Dialog.Trigger className="rounded-ui-md bg-primary text-primary-foreground h-10 px-4 text-sm font-medium">
										Open dialog
									</Dialog.Trigger>
									<Dialog.Content>
										<Dialog.Title>Confirm changes</Dialog.Title>
										<Dialog.Description>
											Your updates will be applied to this workspace.
										</Dialog.Description>
										<div className="dialog-actions">
											<Button variant="outline">Cancel</Button>
											<Button>Save changes</Button>
										</div>
									</Dialog.Content>
								</Dialog>
							</ComponentSection>
							<ComponentSection
								id="dropdown-menu"
								name="Dropdown menu"
								description="Action menu that opens with mouse or keyboard."
								code={
									'<DropdownMenu>\n  <DropdownMenu.Trigger>Options</DropdownMenu.Trigger>\n  <DropdownMenu.Content>\n    <DropdownMenu.Item>Edit profile</DropdownMenu.Item>\n  </DropdownMenu.Content>\n</DropdownMenu>'
								}>
								<DropdownMenu>
									<DropdownMenu.Trigger className="rounded-ui-md border-border bg-background text-foreground h-9 border px-3 text-sm">
										Options⌄
									</DropdownMenu.Trigger>
									<DropdownMenu.Content>
										<DropdownMenu.Item>Edit profile</DropdownMenu.Item>
										<DropdownMenu.Item>Manage team</DropdownMenu.Item>
										<DropdownMenu.Item>Billing</DropdownMenu.Item>
										<DropdownMenu.Separator />
										<DropdownMenu.Item>Sign out</DropdownMenu.Item>
									</DropdownMenu.Content>
								</DropdownMenu>
							</ComponentSection>
							<ComponentSection
								id="tooltip"
								name="Tooltip"
								description="Concise context that appears on hover or focus."
								code={
									'<Tooltip.Provider>\n  <Tooltip>\n    <Tooltip.Trigger>Hover me</Tooltip.Trigger>\n    <Tooltip.Content>Helpful context</Tooltip.Content>\n  </Tooltip>\n</Tooltip.Provider>'
								}>
								<Tooltip.Provider>
									<Tooltip>
										<Tooltip.Trigger className="rounded-ui-md border-border bg-background text-foreground h-9 border px-3 text-sm">
											Hover or focus me
										</Tooltip.Trigger>
										<Tooltip.Content>
											Helpful context for this action
										</Tooltip.Content>
									</Tooltip>
								</Tooltip.Provider>
							</ComponentSection>
							<ComponentSection
								id="checkbox"
								name="Checkbox"
								description="Toggleable choice with Base UI accessibility."
								code={'<Checkbox aria-label="Accept terms" defaultChecked />'}>
								<div className="control-row">
									<Checkbox
										aria-label="Accept terms"
										defaultChecked
									/>
									<Label>Accept terms and conditions</Label>
									<Checkbox aria-label="Subscribe to updates" />
									<Label>Subscribe to updates</Label>
								</div>
							</ComponentSection>
							<ComponentSection
								id="switch"
								name="Switch"
								description="Control for toggling settings that apply immediately."
								code={
									'<Switch aria-label="Enable notifications" defaultChecked />'
								}>
								<div className="control-row">
									<Switch
										aria-label="Enable notifications"
										defaultChecked
									/>
									<Label>Enable email notifications</Label>
									<Switch aria-label="Enable weekly report" />
									<Label>Weekly report</Label>
								</div>
							</ComponentSection>
							<ComponentSection
								id="select"
								name="Select"
								description="Choose from a list with keyboard navigation."
								code={
									'<Select defaultValue="weekly">\n  <Select.Trigger><Select.Value /></Select.Trigger>\n  <Select.Content>\n    <Select.Item value="daily">Daily</Select.Item>\n    <Select.Item value="weekly">Weekly</Select.Item>\n  </Select.Content>\n</Select>'
								}>
								<div className="select-demo">
									<Label>Report frequency</Label>
									<Select defaultValue="weekly">
										<Select.Trigger>
											<Select.Value placeholder="Choose frequency" />
										</Select.Trigger>
										<Select.Content>
											<Select.Item value="daily">Daily</Select.Item>
											<Select.Item value="weekly">Weekly</Select.Item>
											<Select.Item value="monthly">Monthly</Select.Item>
										</Select.Content>
									</Select>
								</div>
							</ComponentSection>
							<ComponentSection
								id="accordion"
								name="Accordion"
								description="Reveal extra detail without filling the page."
								code={
									'<Accordion>\n  <Accordion.Item value="details">\n    <Accordion.Trigger>Account details</Accordion.Trigger>\n    <Accordion.Content>Manage account settings.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>'
								}>
								<Accordion className="accordion-demo">
									<Accordion.Item value="profile">
										<Accordion.Trigger>Profile information</Accordion.Trigger>
										<Accordion.Content>
											Manage your name, email address, and profile
											preferences.
										</Accordion.Content>
									</Accordion.Item>
									<Accordion.Item value="billing">
										<Accordion.Trigger>Billing and plans</Accordion.Trigger>
										<Accordion.Content>
											Review your current plan, payment method, and invoices.
										</Accordion.Content>
									</Accordion.Item>
								</Accordion>
							</ComponentSection>
							<ComponentSection
								id="avatar"
								name="Avatar"
								description="Visual identity with fallback when no image is available."
								code={
									'<Avatar className="size-10 rounded-full">\n  <Avatar.Fallback>AW</Avatar.Fallback>\n</Avatar>'
								}>
								<div className="avatar-demo">
									<AvatarGroup aria-label="Project contributors">
										<Avatar className="size-10 rounded-full">
											<Avatar.Fallback>AW</Avatar.Fallback>
										</Avatar>
										<Avatar className="size-10 rounded-full">
											<Avatar.Fallback>MK</Avatar.Fallback>
										</Avatar>
										<Avatar className="size-10 rounded-full">
											<Avatar.Fallback>JL</Avatar.Fallback>
										</Avatar>
										<AvatarGroup.Count aria-label="2 more contributors">
											+2
										</AvatarGroup.Count>
									</AvatarGroup>
								</div>
							</ComponentSection>
							<ComponentSection
								id="table"
								name="Table"
								description="Semantic table with horizontal scroll for wide data."
								code={
									'<Table>\n  <Table.Header><Table.Row><Table.Head>Name</Table.Head></Table.Row></Table.Header>\n  <Table.Body><Table.Row><Table.Cell>Olivia Martin</Table.Cell></Table.Row></Table.Body>\n</Table>'
								}>
								<Table>
									<Table.Header>
										<Table.Row>
											<Table.Head>Name</Table.Head>
											<Table.Head>Status</Table.Head>
											<Table.Head className="text-right">Amount</Table.Head>
										</Table.Row>
									</Table.Header>
									<Table.Body>
										<Table.Row>
											<Table.Cell>Olivia Martin</Table.Cell>
											<Table.Cell>
												<Badge variant="success">Paid</Badge>
											</Table.Cell>
											<Table.Cell className="text-right">
												$1,250.00
											</Table.Cell>
										</Table.Row>
										<Table.Row>
											<Table.Cell>Jackson Lee</Table.Cell>
											<Table.Cell>
												<Badge variant="warning">Pending</Badge>
											</Table.Cell>
											<Table.Cell className="text-right">$830.00</Table.Cell>
										</Table.Row>
										<Table.Row>
											<Table.Cell>Isabella Nguyen</Table.Cell>
											<Table.Cell>
												<Badge variant="success">Paid</Badge>
											</Table.Cell>
											<Table.Cell className="text-right">
												$2,410.00
											</Table.Cell>
										</Table.Row>
									</Table.Body>
								</Table>
							</ComponentSection>
							<ComponentSection
								id="progress"
								name="Progress"
								description="Visual representation of task or process progress."
								code={'<Progress value={64} aria-label="Upload progress" />'}>
								<div className="progress-demo">
									<div className="progress-label">
										<span>Storage used</span>
										<span>64%</span>
									</div>
									<Progress
										value={64}
										aria-label="Storage used"
									/>
								</div>
							</ComponentSection>
							<ComponentSection
								id="skeleton"
								name="Skeleton"
								description="Content placeholder while data is loading."
								code={'<Skeleton className="h-4 w-40" />'}>
								<div className="skeleton-demo">
									<Skeleton className="size-10 rounded-full" />
									<div className="skeleton-lines">
										<Skeleton className="h-3 w-40" />
										<Skeleton className="h-3 w-28" />
									</div>
								</div>
							</ComponentSection>
							<ComponentSection
								id="alert"
								name="Alert"
								description="Status message with clear urgency."
								code={
									'<Alert variant="success">\n  <Alert.Title>Changes saved</Alert.Title>\n  <Alert.Description>Your settings are up to date.</Alert.Description>\n</Alert>'
								}>
								<div className="alert-demo">
									<Alert variant="success">
										<Alert.Title>Changes saved</Alert.Title>
										<Alert.Description>
											Your settings are up to date.
										</Alert.Description>
									</Alert>
									<Alert variant="warning">
										<Alert.Title>Storage almost full</Alert.Title>
										<Alert.Description>
											You have used 90% of your available storage.
										</Alert.Description>
									</Alert>
								</div>
							</ComponentSection>
							<ComponentSection
								id="popover"
								name="Popover"
								description="Small panel for extra options or contextual input."
								code={
									'<Popover>\n  <Popover.Trigger>Open filters</Popover.Trigger>\n  <Popover.Content>\n    <Popover.Title>Quick filters</Popover.Title>\n    <Popover.Description>Choose what to display.</Popover.Description>\n  </Popover.Content>\n</Popover>'
								}>
								<Popover>
									<Popover.Trigger className="rounded-ui-md border-border bg-background text-foreground h-9 border px-3 text-sm">
										Open filters
									</Popover.Trigger>
									<Popover.Content>
										<Popover.Title>Quick filters</Popover.Title>
										<Popover.Description>
											Choose what to display in your report.
										</Popover.Description>
									</Popover.Content>
								</Popover>
							</ComponentSection>
							<ComponentSection
								id="radio-group"
								name="Radio group"
								description="Pick one option from mutually exclusive choices."
								code={
									'<RadioGroup defaultValue="comfortable">\n  <RadioGroup.Item value="compact" aria-label="Compact" /> Compact\n  <RadioGroup.Item value="comfortable" aria-label="Comfortable" /> Comfortable\n</RadioGroup>'
								}>
								<RadioGroup
									defaultValue="comfortable"
									className="max-w-xs">
									<div className="radio-option">
										<RadioGroup.Item
											value="compact"
											aria-label="Compact"
										/>
										<Label>Compact spacing</Label>
									</div>
									<div className="radio-option">
										<RadioGroup.Item
											value="comfortable"
											aria-label="Comfortable"
										/>
										<Label>Comfortable spacing</Label>
									</div>
									<div className="radio-option">
										<RadioGroup.Item
											value="spacious"
											aria-label="Spacious"
										/>
										<Label>Spacious spacing</Label>
									</div>
								</RadioGroup>
							</ComponentSection>
							<ComponentSection
								id="toggle-group"
								name="Toggle group"
								description="Compact view options with single or multiple active values."
								code={
									'<ToggleGroup defaultValue={["grid"]} aria-label="View mode">\n  <ToggleGroup.Item value="list">List</ToggleGroup.Item>\n  <ToggleGroup.Item value="grid">Grid</ToggleGroup.Item>\n</ToggleGroup>'
								}>
								<ToggleGroup
									defaultValue={['grid']}
									aria-label="View mode">
									<ToggleGroup.Item value="list">List</ToggleGroup.Item>
									<ToggleGroup.Item value="grid">Grid</ToggleGroup.Item>
									<ToggleGroup.Item value="board">Board</ToggleGroup.Item>
								</ToggleGroup>
							</ComponentSection>
							<ComponentSection
								id="breadcrumb"
								name="Breadcrumb"
								description="Show the page position in the navigation hierarchy."
								code={
									'<Breadcrumb>\n  <Breadcrumb.List>\n    <Breadcrumb.Item><Breadcrumb.Link href="#">Home</Breadcrumb.Link></Breadcrumb.Item>\n    <Breadcrumb.Separator />\n    <Breadcrumb.Item><Breadcrumb.Page>Settings</Breadcrumb.Page></Breadcrumb.Item>\n  </Breadcrumb.List>\n</Breadcrumb>'
								}>
								<Breadcrumb>
									<Breadcrumb.List>
										<Breadcrumb.Item>
											<Breadcrumb.Link href="/">Workspace</Breadcrumb.Link>
										</Breadcrumb.Item>
										<Breadcrumb.Separator />
										<Breadcrumb.Item>
											<Breadcrumb.Link href="/components/card">
												Settings
											</Breadcrumb.Link>
										</Breadcrumb.Item>
										<Breadcrumb.Separator />
										<Breadcrumb.Item>
											<Breadcrumb.Page>Members</Breadcrumb.Page>
										</Breadcrumb.Item>
									</Breadcrumb.List>
								</Breadcrumb>
							</ComponentSection>
							<ComponentSection
								id="field"
								name="Field"
								description="Field connects label, description, and validation messages to a form control."
								code={
									'<Field name="email">\n  <Field.Label>Email</Field.Label>\n  <Input type="email" />\n  <Field.Description>Work email preferred.</Field.Description>\n  <Field.Error />\n</Field>'
								}>
								<Field
									name="email"
									className="field-doc">
									<Field.Label>Email address</Field.Label>
									<Input
										type="email"
										placeholder="you@company.com"
									/>
									<Field.Description>
										Use your work email address.
									</Field.Description>
									<Field.Error />
								</Field>
							</ComponentSection>
							<ComponentSection
								id="slider"
								name="Slider"
								description="Set a value in a range with mouse, keyboard, or touch."
								code={
									'<Slider defaultValue={35} min={0} max={100} aria-label="Volume" />'
								}>
								<Slider
									className="slider-doc"
									defaultValue={35}
									min={0}
									max={100}
									aria-label="Volume"
								/>
							</ComponentSection>
							<ComponentSection
								id="number-field"
								name="Number field"
								description="Number input with increment and decrement buttons."
								code={
									'<NumberField defaultValue={2} min={1} max={10}>\n  <NumberField.Group>\n    <NumberField.Decrement />\n    <NumberField.Input aria-label="Seats" />\n    <NumberField.Increment />\n  </NumberField.Group>\n</NumberField>'
								}>
								<NumberField
									defaultValue={2}
									min={1}
									max={10}
									className="number-doc">
									<NumberField.Group>
										<NumberField.Decrement aria-label="Decrease seats" />
										<NumberField.Input aria-label="Seats" />
										<NumberField.Increment aria-label="Increase seats" />
									</NumberField.Group>
								</NumberField>
							</ComponentSection>
							<ComponentSection
								id="collapsible"
								name="Collapsible"
								description="Show or hide a content section interactively."
								code={
									'<Collapsible>\n  <Collapsible.Trigger>Show details</Collapsible.Trigger>\n  <Collapsible.Content>Additional information.</Collapsible.Content>\n</Collapsible>'
								}>
								<Collapsible className="collapsible-doc">
									<Collapsible.Trigger>
										Show additional details
									</Collapsible.Trigger>
									<Collapsible.Content className="collapsible-panel">
										More information is available when you need it.
									</Collapsible.Content>
								</Collapsible>
							</ComponentSection>
							<ComponentSection
								id="alert-dialog"
								name="Alert dialog"
								description="Confirm destructive actions before they run."
								code={
									'<AlertDialog>\n  <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>\n  <AlertDialog.Content>\n    <AlertDialog.Header>\n      <AlertDialog.Title>Delete project?</AlertDialog.Title>\n      <AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>\n    </AlertDialog.Header>\n    <AlertDialog.Footer>\n      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>\n      <AlertDialog.Action variant="danger">Delete</AlertDialog.Action>\n    </AlertDialog.Footer>\n  </AlertDialog.Content>\n</AlertDialog>'
								}>
								<AlertDialog>
									<AlertDialog.Trigger className="rounded-ui-md bg-danger text-danger-foreground h-10 px-4 text-sm font-medium">
										Delete project
									</AlertDialog.Trigger>
									<AlertDialog.Content>
										<AlertDialog.Header>
											<AlertDialog.Title>Delete project?</AlertDialog.Title>
											<AlertDialog.Description>
												This action cannot be undone. All project data will
												be removed permanently.
											</AlertDialog.Description>
										</AlertDialog.Header>
										<AlertDialog.Footer>
											<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
											<AlertDialog.Action variant="danger">
												Delete project
											</AlertDialog.Action>
										</AlertDialog.Footer>
									</AlertDialog.Content>
								</AlertDialog>
							</ComponentSection>
							<ComponentSection
								id="sheet"
								name="Sheet"
								description="Side panel for settings or longer details."
								code={
									'<Sheet>\n  <Sheet.Trigger>Open sheet</Sheet.Trigger>\n  <Sheet.Content>\n    <Sheet.Header>\n      <Sheet.Title>Workspace settings</Sheet.Title>\n      <Sheet.Description>Update how your team works.</Sheet.Description>\n    </Sheet.Header>\n    <Sheet.Footer>\n      <Sheet.Close>Cancel</Sheet.Close>\n      <Button>Save changes</Button>\n    </Sheet.Footer>\n  </Sheet.Content>\n</Sheet>'
								}>
								<div className="demo-row">
									<Sheet>
										<Sheet.Trigger className="rounded-ui-md border-border bg-background text-foreground h-10 border px-4 text-sm font-medium">
											Open sheet
										</Sheet.Trigger>
										<Sheet.Content>
											<Sheet.Header>
												<Sheet.Title>Workspace settings</Sheet.Title>
												<Sheet.Description>
													Update how your team works and who can access
													this workspace.
												</Sheet.Description>
											</Sheet.Header>
											<Sheet.Footer>
												<Sheet.Close className="rounded-ui-md border-border text-foreground hover:bg-muted h-10 border px-4 text-sm font-medium">
													Cancel
												</Sheet.Close>
												<Button>Save changes</Button>
											</Sheet.Footer>
										</Sheet.Content>
									</Sheet>
									<Sheet>
										<Sheet.Trigger className="rounded-ui-md border-border bg-background text-foreground h-10 border px-4 text-sm font-medium">
											Open from left
										</Sheet.Trigger>
										<Sheet.Content side="left">
											<Sheet.Header>
												<Sheet.Title>Navigation</Sheet.Title>
												<Sheet.Description>
													Jump to another section of your workspace.
												</Sheet.Description>
											</Sheet.Header>
										</Sheet.Content>
									</Sheet>
								</div>
							</ComponentSection>
							<ComponentSection
								id="scroll-area"
								name="Scroll area"
								description="Scroll area with lightweight themed scrollbars."
								code={
									'<ScrollArea className="h-40 w-full max-w-md">\n  <div className="p-4">Long content goes here.</div>\n</ScrollArea>'
								}>
								<ScrollArea className="scroll-demo">
									<div className="scroll-content">
										<p>
											Scroll areas keep long content contained without
											changing the surrounding layout.
										</p>
										<p>
											Custom scrollbars stay out of the way until the user
											starts scrolling or hovers over the region.
										</p>
										<p>
											Keyboard navigation and native scrolling behavior are
											preserved.
										</p>
										<p>
											Use a fixed height or max height so the overflow state
											has a clear boundary.
										</p>
									</div>
								</ScrollArea>
							</ComponentSection>
							<ComponentSection
								id="toast"
								name="Toast"
								description="Brief notification for user action results."
								code={
									'<ToastProvider>\n  <App />\n  <Toaster />\n</ToastProvider>\n\nconst { add } = useToastManager();\nadd({ title: "Changes saved", description: "Your settings are up to date." });'
								}>
								<ToastDemo />
							</ComponentSection>
							<ComponentSection
								id="pagination"
								name="Pagination"
								description="Page navigation for tables and data lists."
								code={
									'<Pagination>\n  <Pagination.Content>\n    <Pagination.Item><Pagination.Previous href="#page-1" /></Pagination.Item>\n    <Pagination.Item><Pagination.Link href="#page-1">1</Pagination.Link></Pagination.Item>\n    <Pagination.Item><Pagination.Link href="#page-2" isActive>2</Pagination.Link></Pagination.Item>\n    <Pagination.Item><Pagination.Ellipsis /></Pagination.Item>\n    <Pagination.Item><Pagination.Next href="#page-3" /></Pagination.Item>\n  </Pagination.Content>\n</Pagination>'
								}>
								<Pagination>
									<Pagination.Content>
										<Pagination.Item>
											<Pagination.Previous href="#pagination" />
										</Pagination.Item>
										<Pagination.Item>
											<Pagination.Link href="#pagination">1</Pagination.Link>
										</Pagination.Item>
										<Pagination.Item>
											<Pagination.Link
												href="#pagination"
												isActive>
												2
											</Pagination.Link>
										</Pagination.Item>
										<Pagination.Item>
											<Pagination.Link href="#pagination">3</Pagination.Link>
										</Pagination.Item>
										<Pagination.Item>
											<Pagination.Ellipsis />
										</Pagination.Item>
										<Pagination.Item>
											<Pagination.Link href="#pagination">8</Pagination.Link>
										</Pagination.Item>
										<Pagination.Item>
											<Pagination.Next href="#pagination" />
										</Pagination.Item>
									</Pagination.Content>
								</Pagination>
							</ComponentSection>
							<ComponentSection
								id="combobox"
								name="Combobox"
								description="Search and select one item from a filterable list."
								code={
									'<Combobox items={fruits} itemToStringLabel={(item) => item.label}>\n  <Combobox.InputGroup>\n    <Combobox.Input aria-label="Choose a fruit" placeholder="Search fruits…" />\n  </Combobox.InputGroup>\n  <Combobox.Content>\n    {fruits.map((fruit) => (\n      <Combobox.Item key={fruit.value} value={fruit}>\n        {fruit.label}\n      </Combobox.Item>\n    ))}\n  </Combobox.Content>\n</Combobox>'
								}>
								<Combobox
									items={[
										{ label: 'Apple', value: 'apple' },
										{ label: 'Banana', value: 'banana' },
										{ label: 'Mango', value: 'mango' },
										{ label: 'Orange', value: 'orange' },
									]}
									itemToStringLabel={(item: { label: string }) => item.label}>
									<Combobox.InputGroup>
										<Combobox.Input
											aria-label="Choose a fruit"
											placeholder="Search fruits…"
										/>
									</Combobox.InputGroup>
									<Combobox.Content>
										{(item: { label: string; value: string }) => (
											<Combobox.Item
												key={item.value}
												value={item}>
												{item.label}
											</Combobox.Item>
										)}
									</Combobox.Content>
								</Combobox>
							</ComponentSection>
							<ComponentSection
								id="meter"
								name="Meter"
								description="Show non-interactive progress or measured capacity."
								code={
									'<Meter label="Storage used" value={72} max={100} variant="warning" />'
								}>
								<div className="meter-demo">
									<Meter
										label="Storage used"
										value={72}
										max={100}
										variant="warning"
									/>
									<Meter
										label="Monthly target"
										value={18}
										max={24}
										variant="success"
									/>
								</div>
							</ComponentSection>
							<ComponentSection
								id="toolbar"
								name="Toolbar"
								description="Group of related actions with efficient keyboard navigation."
								code={
									'<Toolbar aria-label="Text formatting">\n  <Toolbar.Group aria-label="Text style">\n    <Toolbar.Button aria-label="Bold">B</Toolbar.Button>\n    <Toolbar.Button aria-label="Italic">I</Toolbar.Button>\n  </Toolbar.Group>\n  <Toolbar.Separator />\n  <Toolbar.Button aria-label="Add link">Link</Toolbar.Button>\n</Toolbar>'
								}>
								<Toolbar aria-label="Text formatting">
									<Toolbar.Group aria-label="Text style">
										<Toolbar.Button aria-label="Bold">
											<strong>B</strong>
										</Toolbar.Button>
										<Toolbar.Button aria-label="Italic">
											<em>I</em>
										</Toolbar.Button>
										<Toolbar.Button aria-label="Underline">
											<u>U</u>
										</Toolbar.Button>
									</Toolbar.Group>
									<Toolbar.Separator />
									<Toolbar.Button aria-label="Add link">Link</Toolbar.Button>
								</Toolbar>
							</ComponentSection>
							<ComponentSection
								id="context-menu"
								name="Context menu"
								description="Contextual action menu opened with right-click or keyboard."
								code={
									'<ContextMenu>\n  <ContextMenu.Trigger>Right-click this card</ContextMenu.Trigger>\n  <ContextMenu.Content>\n    <ContextMenu.Item>Rename</ContextMenu.Item>\n    <ContextMenu.Item>Duplicate</ContextMenu.Item>\n    <ContextMenu.Separator />\n    <ContextMenu.Item>Delete</ContextMenu.Item>\n  </ContextMenu.Content>\n</ContextMenu>'
								}>
								<ContextMenu>
									<ContextMenu.Trigger className="context-demo">
										Right-click this card
									</ContextMenu.Trigger>
									<ContextMenu.Content>
										<ContextMenu.Item>Rename</ContextMenu.Item>
										<ContextMenu.Item>Duplicate</ContextMenu.Item>
										<ContextMenu.Separator />
										<ContextMenu.Item>Delete</ContextMenu.Item>
									</ContextMenu.Content>
								</ContextMenu>
							</ComponentSection>
							<ComponentSection
								id="otp-field"
								name="OTP field"
								description="Verification code input with one character per slot and paste support."
								code={
									'<OTPField length={6} aria-label="Verification code">\n  <OTPField.Input />\n  <OTPField.Input />\n  <OTPField.Input />\n  <OTPField.Separator />\n  <OTPField.Input />\n  <OTPField.Input />\n  <OTPField.Input />\n</OTPField>'
								}>
								<OTPField
									length={6}
									aria-label="Verification code">
									<OTPField.Input />
									<OTPField.Input />
									<OTPField.Input />
									<OTPField.Separator />
									<OTPField.Input />
									<OTPField.Input />
									<OTPField.Input />
								</OTPField>
							</ComponentSection>
							<ComponentSection
								id="autocomplete"
								name="Autocomplete"
								description="Suggest options as the user types, without forcing a list choice."
								code={
									'<Autocomplete items={tags} itemToStringValue={(tag) => tag.label}>\n  <Autocomplete.Input aria-label="Search tags" placeholder="Type a tag…" />\n  <Autocomplete.Content>\n    <Autocomplete.Item value={tags[0]}>{tags[0].label}</Autocomplete.Item>\n    <Autocomplete.Item value={tags[1]}>{tags[1].label}</Autocomplete.Item>\n  </Autocomplete.Content>\n</Autocomplete>'
								}>
								<div className="autocomplete-demo">
									<Autocomplete
										items={[
											{ label: 'Design', value: 'design' },
											{ label: 'Engineering', value: 'engineering' },
											{ label: 'Operations', value: 'operations' },
										]}
										itemToStringValue={(tag: {
											label: string
											value: string
										}) => tag.label}>
										<Autocomplete.InputGroup>
											<Autocomplete.Input
												aria-label="Search tags"
												placeholder="Type a team…"
											/>
										</Autocomplete.InputGroup>
										<Autocomplete.Content>
											<Autocomplete.Item
												value={{ label: 'Design', value: 'design' }}>
												Design
											</Autocomplete.Item>
											<Autocomplete.Item
												value={{
													label: 'Engineering',
													value: 'engineering',
												}}>
												Engineering
											</Autocomplete.Item>
											<Autocomplete.Item
												value={{
													label: 'Operations',
													value: 'operations',
												}}>
												Operations
											</Autocomplete.Item>
										</Autocomplete.Content>
									</Autocomplete>
								</div>
							</ComponentSection>
							<ComponentSection
								id="fieldset"
								name="Fieldset"
								description="Group form controls under one associated legend."
								code={
									'<Fieldset>\n  <Fieldset.Legend>Contact details</Fieldset.Legend>\n  <Field name="email">\n    <Field.Label>Email</Field.Label>\n    <Input type="email" />\n  </Field>\n</Fieldset>'
								}>
								<Fieldset className="fieldset-demo">
									<Fieldset.Legend>Contact details</Fieldset.Legend>
									<Field
										name="contact-email"
										className="field-doc">
										<Field.Label>Email address</Field.Label>
										<Input
											type="email"
											placeholder="you@company.com"
										/>
									</Field>
									<Field
										name="contact-role"
										className="field-doc">
										<Field.Label>Role</Field.Label>
										<Input placeholder="e.g. Product designer" />
									</Field>
								</Fieldset>
							</ComponentSection>
							<ComponentSection
								id="menubar"
								name="Menubar"
								description="Application-level menu with keyboard navigation between menus."
								code={
									'<Menubar aria-label="Application menu">\n  <Menubar.Menu>\n    <Menubar.Trigger>File</Menubar.Trigger>\n    <Menubar.Content>\n      <Menubar.Item>New project</Menubar.Item>\n      <Menubar.Item>Open…</Menubar.Item>\n      <Menubar.Separator />\n      <Menubar.Item>Settings</Menubar.Item>\n    </Menubar.Content>\n  </Menubar.Menu>\n</Menubar>'
								}>
								<Menubar aria-label="Application menu">
									<Menubar.Menu>
										<Menubar.Trigger>File</Menubar.Trigger>
										<Menubar.Content>
											<Menubar.Item>New project</Menubar.Item>
											<Menubar.Item>Open…</Menubar.Item>
											<Menubar.Separator />
											<Menubar.Item>Settings</Menubar.Item>
										</Menubar.Content>
									</Menubar.Menu>
									<Menubar.Menu>
										<Menubar.Trigger>Edit</Menubar.Trigger>
										<Menubar.Content>
											<Menubar.Item>Undo</Menubar.Item>
											<Menubar.Item>Redo</Menubar.Item>
										</Menubar.Content>
									</Menubar.Menu>
									<Menubar.Menu>
										<Menubar.Trigger>View</Menubar.Trigger>
										<Menubar.Content>
											<Menubar.Item>Zoom in</Menubar.Item>
											<Menubar.Item>Zoom out</Menubar.Item>
										</Menubar.Content>
									</Menubar.Menu>
								</Menubar>
							</ComponentSection>
							<ComponentSection
								id="navigation-menu"
								name="Navigation menu"
								description="Site navigation with dropdown panels that stay keyboard-friendly."
								code={
									'<NavigationMenu>\n  <NavigationMenu.List>\n    <NavigationMenu.Item>\n      <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>\n      <NavigationMenu.Content>\n        <NavigationMenu.Link href="#overview">Overview</NavigationMenu.Link>\n        <NavigationMenu.Link href="#integrations">Integrations</NavigationMenu.Link>\n      </NavigationMenu.Content>\n    </NavigationMenu.Item>\n  </NavigationMenu.List>\n</NavigationMenu>'
								}>
								<NavigationMenu>
									<NavigationMenu.List>
										<NavigationMenu.Item>
											<NavigationMenu.Trigger>
												Products
											</NavigationMenu.Trigger>
											<NavigationMenu.Content>
												<div className="navigation-links">
													<NavigationMenu.Link href="/">
														<strong>Overview</strong>
														<span>Explore the component library.</span>
													</NavigationMenu.Link>
													<NavigationMenu.Link href="/components/button">
														<strong>Components</strong>
														<span>Browse controls and patterns.</span>
													</NavigationMenu.Link>
												</div>
											</NavigationMenu.Content>
										</NavigationMenu.Item>
										<NavigationMenu.Item>
											<NavigationMenu.Trigger>
												Resources
											</NavigationMenu.Trigger>
											<NavigationMenu.Content>
												<div className="navigation-links">
													<NavigationMenu.Link href="/">
														<strong>Getting started</strong>
														<span>Install and use walidui.</span>
													</NavigationMenu.Link>
												</div>
											</NavigationMenu.Content>
										</NavigationMenu.Item>
										<NavigationMenu.Item>
											<NavigationMenu.Link href="https://github.com/walidsj/walid-ui">
												GitHub
											</NavigationMenu.Link>
										</NavigationMenu.Item>
									</NavigationMenu.List>
									<NavigationMenu.Portal>
										<NavigationMenu.Positioner
											sideOffset={4}
											className="z-50">
											<NavigationMenu.Popup>
												<NavigationMenu.Viewport />
											</NavigationMenu.Popup>
										</NavigationMenu.Positioner>
									</NavigationMenu.Portal>
								</NavigationMenu>
							</ComponentSection>
							<ComponentSection
								id="checkbox-group"
								name="Checkbox group"
								description="Manage values of multiple checkboxes sharing state."
								code={
									'<CheckboxGroup defaultValue={["email"]} aria-label="Notification channels">\n  <label><Checkbox value="email" /> Email updates</label>\n  <label><Checkbox value="sms" /> SMS alerts</label>\n</CheckboxGroup>'
								}>
								<CheckboxGroup
									defaultValue={['email']}
									aria-label="Notification channels"
									className="checkbox-group-demo">
									<label>
										<Checkbox value="email" /> Email updates
									</label>
									<label>
										<Checkbox value="sms" /> SMS alerts
									</label>
									<label>
										<Checkbox value="weekly" /> Weekly summary
									</label>
								</CheckboxGroup>
							</ComponentSection>
							<ComponentSection
								id="preview-card"
								name="Preview card"
								description="Show link context on hover or keyboard focus."
								code={
									'<PreviewCard>\n  <PreviewCard.Trigger href="https://example.com">Project handbook</PreviewCard.Trigger>\n  <PreviewCard.Content>\n    <strong>Project handbook</strong>\n    <p>Guides and resources for the team.</p>\n  </PreviewCard.Content>\n</PreviewCard>'
								}>
								<p className="preview-card-demo">
									Read the{' '}
									<PreviewCard>
										<PreviewCard.Trigger
											href="https://example.com"
											target="_blank">
											project handbook
										</PreviewCard.Trigger>
										<PreviewCard.Content>
											<strong>Project handbook</strong>
											<p>
												Guides, standards, and useful resources for your
												team.
											</p>
										</PreviewCard.Content>
									</PreviewCard>{' '}
									for team guides and working standards.
								</p>
							</ComponentSection>
							<ComponentSection
								id="drawer"
								name="Drawer"
								description="Bottom panel with swipe gesture for contextual content or actions."
								code={
									'<Drawer>\n  <Drawer.Trigger>Open drawer</Drawer.Trigger>\n  <Drawer.Content>\n    <Drawer.Header>\n      <Drawer.Title>Share report</Drawer.Title>\n      <Drawer.Description>Choose how to share this report.</Drawer.Description>\n    </Drawer.Header>\n    <Drawer.Footer><Drawer.Close>Done</Drawer.Close></Drawer.Footer>\n  </Drawer.Content>\n</Drawer>'
								}>
								<Drawer>
									<Drawer.Trigger className="rounded-ui-md border-border bg-background text-foreground h-10 border px-4 text-sm font-medium">
										Open drawer
									</Drawer.Trigger>
									<Drawer.Content>
										<Drawer.Header>
											<Drawer.Title>Share report</Drawer.Title>
											<Drawer.Description>
												Choose how you want to share this report with your
												team.
											</Drawer.Description>
										</Drawer.Header>
										<div className="drawer-options">
											<Button variant="outline">Copy link</Button>
											<Button variant="outline">Invite by email</Button>
										</div>
										<Drawer.Footer>
											<Drawer.Close className="rounded-ui-md border-border text-foreground hover:bg-muted h-10 border px-4 text-sm font-medium">
												Done
											</Drawer.Close>
										</Drawer.Footer>
									</Drawer.Content>
								</Drawer>
							</ComponentSection>
							<ComponentSection
								id="toggle"
								name="Toggle"
								description="Two-state button for enabling a preference or mode."
								code={
									'<Toggle aria-label="Enable notifications" defaultPressed>Notifications</Toggle>'
								}>
								<Toggle
									aria-label="Enable notifications"
									defaultPressed>
									Notifications
								</Toggle>
							</ComponentSection>
							<ComponentSection
								id="form"
								name="Form"
								description="HTML form with value collection and integrated Base UI validation."
								code={
									'<Form onFormSubmit={(values) => save(values)}>\n  <Field name="email">\n    <Field.Label>Email</Field.Label>\n    <Input type="email" required />\n    <Field.Error />\n  </Field>\n  <Button type="submit">Save</Button>\n</Form>'
								}>
								<Form
									className="form-demo"
									onFormSubmit={(values) =>
										window.alert(`Submitted: ${JSON.stringify(values)}`)
									}>
									<Field name="email">
										<Field.Label>Email address</Field.Label>
										<Input
											type="email"
											placeholder="you@example.com"
											required
										/>
										<Field.Error />
									</Field>
									<Button type="submit">Save</Button>
								</Form>
							</ComponentSection>
							<ComponentSection
								id="container"
								name="Container"
								description="Constrain content width and keep responsive padding at viewport edges."
								code={'<Container>\n  <main>Page content</main>\n</Container>'}>
								<div className="container-demo">
									<Container>
										<div>
											Content stays centered with responsive side padding.
										</div>
									</Container>
								</div>
							</ComponentSection>
							<ComponentSection
								id="radio"
								name="Radio"
								description="Single-choice control usable standalone or inside a RadioGroup."
								code={
									'<RadioGroup name="density" defaultValue="comfortable">\n  <label><Radio value="comfortable" /> Comfortable</label>\n  <label><Radio value="compact" /> Compact</label>\n</RadioGroup>'
								}>
								<RadioGroup
									name="density"
									defaultValue="comfortable"
									className="radio-demo">
									<label>
										<Radio value="comfortable" /> Comfortable
									</label>
									<label>
										<Radio value="compact" /> Compact
									</label>
								</RadioGroup>
							</ComponentSection>
							<ComponentSection
								id="aspect-ratio"
								name="Aspect ratio"
								description="Keep media aspect ratio consistent across layout widths."
								code={
									'<AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">\n  <img src="/cover.jpg" alt="Project cover" className="size-full object-cover" />\n</AspectRatio>'
								}>
								<AspectRatio
									ratio={16 / 9}
									aria-label="Project cover preview"
									className="aspect-demo">
									<span>16:9 media preview</span>
								</AspectRatio>
							</ComponentSection>
							<ComponentSection
								id="kbd"
								name="Keyboard key"
								description="Render keyboard key labels semantically, e.g. shortcuts."
								code={'<span>Open search <Kbd>⌘</Kbd> <Kbd>K</Kbd></span>'}>
								<p className="kbd-demo">
									Open search <Kbd>⌘</Kbd> <Kbd>K</Kbd>
								</p>
							</ComponentSection>
							<ComponentSection
								id="empty"
								name="Empty state"
								description="Clear message and guidance when there is no content to show."
								code={
									'<Empty>\n  <Empty.Title>No reports yet</Empty.Title>\n  <Empty.Description>Create your first report to see it here.</Empty.Description>\n  <Button>Create report</Button>\n</Empty>'
								}>
								<Empty className="empty-demo">
									<Empty.Title>No reports yet</Empty.Title>
									<Empty.Description>
										Create your first report to see it here.
									</Empty.Description>
									<Button size="sm">Create report</Button>
								</Empty>
							</ComponentSection>
							<ComponentSection
								id="inline-code"
								name="Inline code"
								description="Mark package names, props, or commands inside text."
								code={
									'<p>Install with <InlineCode>npm install @walidsj/react-ui</InlineCode>.</p>'
								}>
								<p className="inline-code-demo">
									Import the <InlineCode>@walidsj/react-ui</InlineCode> package
									and use the <InlineCode>Button</InlineCode> component.
								</p>
							</ComponentSection>
							<ComponentSection
								id="spinner"
								name="Spinner"
								description="Ongoing process indicator with accessible status label."
								code={'<Spinner size="md" label="Saving changes" />'}>
								<div className="spinner-demo">
									<Spinner size="sm" />
									<Spinner size="md" />
									<Spinner
										size="lg"
										label="Loading preview"
									/>
								</div>
							</ComponentSection>
							<ComponentSection
								id="button-group"
								name="Button group"
								description="Group related actions in a horizontal or vertical layout."
								code={
									'<ButtonGroup aria-label="Document actions">\n  <Button>Save</Button>\n  <Button variant="outline">Cancel</Button>\n</ButtonGroup>'
								}>
								<ButtonGroup aria-label="Document actions">
									<Button>Save</Button>
									<Button variant="outline">Cancel</Button>
								</ButtonGroup>
							</ComponentSection>
							<ComponentSection
								id="visually-hidden"
								name="Visually hidden"
								description="Helper text readable by assistive tech and revealable on keyboard focus."
								code={
									'<Button aria-label="Close dialog">\n  <CloseIcon />\n  <VisuallyHidden>Close</VisuallyHidden>\n</Button>'
								}>
								<Button
									variant="outline"
									aria-label="Close dialog">
									<span aria-hidden="true">×</span>
									<VisuallyHidden>Close dialog</VisuallyHidden>
								</Button>
							</ComponentSection>
							<ComponentSection
								id="sidebar"
								name="Sidebar"
								description="Composable side navigation area with app content and actions."
								code={
									'<Sidebar aria-label="Main navigation">\n  <Sidebar.Header>Workspace</Sidebar.Header>\n  <Sidebar.Content>\n    <Sidebar.Group>\n      <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>\n      <Sidebar.Menu>\n        <Sidebar.MenuItem>\n          <Sidebar.MenuButton href="/overview" aria-current="page">Overview</Sidebar.MenuButton>\n        </Sidebar.MenuItem>\n      </Sidebar.Menu>\n    </Sidebar.Group>\n  </Sidebar.Content>\n  <Sidebar.Footer>Account</Sidebar.Footer>\n</Sidebar>'
								}>
								<div className="sidebar-demo">
									<Sidebar aria-label="Main navigation">
										<Sidebar.Header>
											<strong>Northstar</strong>
										</Sidebar.Header>
										<Sidebar.Content>
											<Sidebar.Group>
												<Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
												<Sidebar.Menu>
													<Sidebar.MenuItem>
														<Sidebar.MenuButton
															href="#overview"
															aria-current="page">
															Overview
														</Sidebar.MenuButton>
													</Sidebar.MenuItem>
													<Sidebar.MenuItem>
														<Sidebar.MenuButton href="#projects">
															Projects
														</Sidebar.MenuButton>
													</Sidebar.MenuItem>
													<Sidebar.MenuItem>
														<Sidebar.MenuButton href="#reports">
															Reports
														</Sidebar.MenuButton>
													</Sidebar.MenuItem>
												</Sidebar.Menu>
											</Sidebar.Group>
											<Sidebar.Group>
												<Sidebar.GroupLabel>Manage</Sidebar.GroupLabel>
												<Sidebar.Menu>
													<Sidebar.MenuItem>
														<Sidebar.MenuButton href="#settings">
															Settings
														</Sidebar.MenuButton>
													</Sidebar.MenuItem>
												</Sidebar.Menu>
											</Sidebar.Group>
										</Sidebar.Content>
										<Sidebar.Footer>
											Signed in as <strong>Olivia</strong>
										</Sidebar.Footer>
									</Sidebar>
								</div>
							</ComponentSection>
							<ComponentSection
								id="icon-button"
								name="Icon button"
								description="Compact action button with a required accessible name."
								code={
									'<IconButton aria-label="Close dialog" variant="outline">\n  <CloseIcon aria-hidden="true" />\n</IconButton>'
								}>
								<div className="demo-row">
									<IconButton
										aria-label="Close dialog"
										variant="outline">
										×
									</IconButton>
									<IconButton
										aria-label="More actions"
										variant="ghost">
										•••
									</IconButton>
									<IconButton
										aria-label="Add item"
										size="sm">
										+
									</IconButton>
								</div>
							</ComponentSection>
							<ComponentSection
								id="link"
								name="Link"
								description="Themed anchor with underline and visible keyboard focus."
								code={'<Link href="/docs">Read the documentation</Link>'}>
								<p className="link-demo">
									Need more detail?{' '}
									<Link href="/">Read the getting started guide</Link>.
								</p>
							</ComponentSection>
							<ComponentSection
								id="description-list"
								name="Description list"
								description="Show label-value pairs using semantic HTML elements."
								code={
									'<DescriptionList>\n  <div><DescriptionList.Term>Name</DescriptionList.Term><DescriptionList.Details>Olivia Martin</DescriptionList.Details></div>\n  <div><DescriptionList.Term>Status</DescriptionList.Term><DescriptionList.Details>Active</DescriptionList.Details></div>\n</DescriptionList>'
								}>
								<DescriptionList
									aria-label="Account details"
									className="description-list-demo">
									<div>
										<DescriptionList.Term>Name</DescriptionList.Term>
										<DescriptionList.Details>
											Olivia Martin
										</DescriptionList.Details>
									</div>
									<div>
										<DescriptionList.Term>Account status</DescriptionList.Term>
										<DescriptionList.Details>Active</DescriptionList.Details>
									</div>
									<div>
										<DescriptionList.Term>Member since</DescriptionList.Term>
										<DescriptionList.Details>
											January 2024
										</DescriptionList.Details>
									</div>
								</DescriptionList>
							</ComponentSection>
							<ComponentSection
								id="status-indicator"
								name="Status indicator"
								description="Combine a colored dot and label so status does not rely on color alone."
								code={
									'<StatusIndicator variant="success">Operational</StatusIndicator>'
								}>
								<div className="demo-row">
									<StatusIndicator variant="success">Operational</StatusIndicator>
									<StatusIndicator variant="warning">
										Needs review
									</StatusIndicator>
									<StatusIndicator variant="danger">Unavailable</StatusIndicator>
									<StatusIndicator>Not configured</StatusIndicator>
								</div>
							</ComponentSection>
						</RouteContext.Provider>
					)}
					{route !== 'getting-started' && <PageNavigation route={route} />}
					<footer className="page-footer">
						<span>walidui</span>
						<span>Built for thoughtful interfaces.</span>
						<a href="https://github.com/walidsj/walid-ui">GitHub ↗</a>
					</footer>
				</div>
			</main>
		</div>
	)
}

createRoot(document.getElementById('root')!).render(
	<ToastProvider>
		<BrowserRouter>
			<Docs />
		</BrowserRouter>
	</ToastProvider>,
)
