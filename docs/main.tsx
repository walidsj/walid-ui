import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  Alert,
  AlertDescription,
  AlertTitle,
  AspectRatio,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  Checkbox,
  CheckboxGroup,
  Form,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Container,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
  Empty,
  EmptyDescription,
  EmptyTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Input,
  InputGroup,
  InputGroupAddon,
  IconButton,
  InlineCode,
  Kbd,
  Label,
  Link,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPortal,
  NavigationMenuPositioner,
  NavigationMenuPopup,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  Meter,
  OTPField,
  OTPFieldInput,
  OTPFieldSeparator,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Progress,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  RadioGroup,
  Radio,
  RadioGroupItem,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  StatusIndicator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  Spinner,
  Slider,
  Separator,
  Switch,
  Textarea,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toaster,
  ToastProvider,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  VisuallyHidden,
  ToggleGroup,
  ToggleGroupItem,
  Toggle,
  useToastManager,
} from "../src";
import "./styles.css";

const sections = [
  { id: "getting-started", name: "Mulai" },
  { id: "button", name: "Button" },
  { id: "input", name: "Input" },
  { id: "textarea", name: "Textarea" },
  { id: "label", name: "Label" },
  { id: "badge", name: "Badge" },
  { id: "card", name: "Card" },
  { id: "separator", name: "Separator" },
  { id: "tabs", name: "Tabs" },
  { id: "dialog", name: "Dialog" },
  { id: "dropdown-menu", name: "Dropdown menu" },
  { id: "tooltip", name: "Tooltip" },
  { id: "checkbox", name: "Checkbox" },
  { id: "switch", name: "Switch" },
  { id: "select", name: "Select" },
  { id: "accordion", name: "Accordion" },
  { id: "avatar", name: "Avatar" },
  { id: "table", name: "Table" },
  { id: "progress", name: "Progress" },
  { id: "skeleton", name: "Skeleton" },
  { id: "alert", name: "Alert" },
  { id: "popover", name: "Popover" },
  { id: "radio-group", name: "Radio group" },
  { id: "toggle-group", name: "Toggle group" },
  { id: "breadcrumb", name: "Breadcrumb" },
  { id: "field", name: "Field" },
  { id: "slider", name: "Slider" },
  { id: "number-field", name: "Number field" },
  { id: "collapsible", name: "Collapsible" },
  { id: "alert-dialog", name: "Alert dialog" },
  { id: "sheet", name: "Sheet" },
  { id: "scroll-area", name: "Scroll area" },
  { id: "toast", name: "Toast" },
  { id: "pagination", name: "Pagination" },
  { id: "combobox", name: "Combobox" },
  { id: "meter", name: "Meter" },
  { id: "toolbar", name: "Toolbar" },
  { id: "context-menu", name: "Context menu" },
  { id: "otp-field", name: "OTP field" },
  { id: "autocomplete", name: "Autocomplete" },
  { id: "fieldset", name: "Fieldset" },
  { id: "menubar", name: "Menubar" },
  { id: "navigation-menu", name: "Navigation menu" },
  { id: "checkbox-group", name: "Checkbox group" },
  { id: "preview-card", name: "Preview card" },
  { id: "drawer", name: "Drawer" },
  { id: "toggle", name: "Toggle" },
  { id: "form", name: "Form" },
  { id: "container", name: "Container" },
  { id: "radio", name: "Radio" },
  { id: "aspect-ratio", name: "Aspect ratio" },
  { id: "kbd", name: "Keyboard key" },
  { id: "empty", name: "Empty state" },
  { id: "inline-code", name: "Inline code" },
  { id: "spinner", name: "Spinner" },
  { id: "button-group", name: "Button group" },
  { id: "visually-hidden", name: "Visually hidden" },
  { id: "sidebar", name: "Sidebar" },
  { id: "icon-button", name: "Icon button" },
  { id: "link", name: "Link" },
  { id: "description-list", name: "Description list" },
  { id: "status-indicator", name: "Status indicator" },
];

function ComponentSection({ id, name, description, children, code }: {
  id: string;
  name: string;
  description: string;
  children: React.ReactNode;
  code: string;
}) {
  const [copied, setCopied] = useState(false);
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="component-section" id={id}>
      <div className="section-heading">
        <div><h2>{name}</h2><p>{description}</p></div>
        <a href={`#${id}`} aria-label={`Link ke ${name}`}>#</a>
      </div>
      <div className="preview">{children}</div>
      <div className="code-wrap"><pre className="code"><code>{code}</code></pre><button className="copy-code" type="button" onClick={copyCode} aria-label={`Salin contoh ${name}`}>{copied ? "Tersalin" : "Salin"}</button></div>
    </section>
  );
}

function GuideCode({ code, label }: {
  code: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-wrap guide-code"><pre className="code"><code>{code}</code></pre><button className="copy-code" type="button" onClick={copyCode} aria-label={`Salin ${label}`}>{copied ? "Tersalin" : "Salin"}</button></div>
  );
}

function ToastDemo() {
  const { add, close } = useToastManager();

  function showToast() {
    const id = add({
      title: "Changes saved",
      description: "Your workspace settings are up to date.",
      actionProps: { children: "Undo", onClick: () => close(id) },
    });
  }

  return <Button onClick={showToast}>Show toast</Button>;
}

function Docs() {
  const [active, setActive] = useState("getting-started");
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("walidui-docs-theme") === "dark"; } catch { return false; }
  });
  const [query, setQuery] = useState("");
  const filteredSections = useMemo(() => sections.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())), [query]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-15% 0px -70% 0px", threshold: [0, 0.2, 0.5] });
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    setDark((value) => {
      const next = !value;
      try { localStorage.setItem("walidui-docs-theme", next ? "dark" : "light"); } catch { /* storage may be unavailable */ }
      return next;
    });
  }

  return (
    <div className={`docs-shell${dark ? " dark" : ""}`}>
      <Toaster />
      <aside className="sidebar">
        <a className="brand" href="#getting-started"><span className="brand-mark">w.</span><span>walid<span className="brand-light">ui</span><small>COMPONENT LIBRARY</small></span></a>
        <label className="search-wrap"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari komponen…" aria-label="Cari komponen" /><kbd>/</kbd></label>
        <div className="nav-label">KOMPONEN <span>{sections.length - 1}</span></div>
        <nav aria-label="Navigasi dokumentasi">
          {filteredSections.map((item) => <a key={item.id} className={active === item.id ? "nav-item active" : "nav-item"} href={`#${item.id}`} onClick={() => setActive(item.id)}>{item.name}</a>)}
          {filteredSections.length === 0 && <p className="no-results">Tidak ada komponen yang cocok.</p>}
        </nav>
        <div className="sidebar-bottom"><span>Built with</span><strong>Base UI</strong><span className="version">v0.2.0</span></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="crumb">walidui <span>/</span> Komponen <span>/</span> <b>{sections.find((item) => item.id === active)?.name ?? "Mulai"}</b></div><button className="theme-toggle" onClick={toggleTheme} aria-label={dark ? "Aktifkan tema terang" : "Aktifkan tema gelap"}>{dark ? "☼" : "◐"}<span>{dark ? "Terang" : "Gelap"}</span></button></header>
        <div className="content">
          <section className="intro" id="getting-started">
            <h1>Komponen untuk<br />membangun <em>lebih cepat.</em></h1>
            <p>Jelajahi pola UI yang konsisten, aksesibel, dan siap digunakan di aplikasi React.</p>
            <div className="intro-meta"><span>{sections.length - 1} komponen</span><span>Base UI</span><span>Tailwind CSS 4</span></div>
            <div className="guide">
              <div className="guide-head"><h2>Mulai</h2><p>Instal paket, impor stylesheet, lalu gunakan komponen dari package root.</p></div>
              <ol className="guide-steps">
                <li>
                  <div className="guide-step-head"><span className="guide-num">1</span><h3>Instal paket</h3></div>
                  <p>Membutuhkan React 19. Paket ini ESM-only.</p>
                  <GuideCode label="perintah instalasi" code={"npm install @walidsj/react-ui"} />
                </li>
                <li>
                  <div className="guide-step-head"><span className="guide-num">2</span><h3>Impor stylesheet</h3></div>
                  <p>Impor sekali di entry aplikasi. Tidak perlu Tailwind atau konfigurasi tambahan untuk mengompilasi CSS library.</p>
                  <GuideCode label="impor stylesheet" code={'import "@walidsj/react-ui/style.css";'} />
                </li>
                <li>
                  <div className="guide-step-head"><span className="guide-num">3</span><h3>Gunakan komponen</h3></div>
                  <p>Impor dari package root, atau per komponen untuk tree-shaking yang lebih granular.</p>
                  <GuideCode label="contoh penggunaan" code={'import { Button, Input, Label } from "@walidsj/react-ui";\nimport "@walidsj/react-ui/style.css";\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="name">Full name</Label>\n      <Input id="name" placeholder="Full name" />\n      <Button>Save changes</Button>\n    </div>\n  );\n}'} />
                  <GuideCode label="impor per komponen" code={'import { Button } from "@walidsj/react-ui/components/button";\nimport { Input } from "@walidsj/react-ui/components/input";'} />
                </li>
                <li>
                  <div className="guide-step-head"><span className="guide-num">4</span><h3>Aktifkan dark mode (opsional)</h3></div>
                  <p>Terapkan class <InlineCode>dark</InlineCode> pada ancestor komponen.</p>
                  <GuideCode label="contoh dark mode" code={'<div className="dark">\n  <Button>Dark theme button</Button>\n</div>'} />
                </li>
              </ol>
              <p className="guide-note">Ikon kontrol internal (chevron, checkmark, tombol tutup) memakai <InlineCode>@tabler/icons-react</InlineCode> sebagai runtime dependency — konsumen tidak perlu menginstalnya terpisah.</p>
            </div>
          </section>

          <div className="section-title"><h2>Komponen</h2><span>{sections.length - 1} tersedia</span></div>
          <ComponentSection id="button" name="Button" description="Aksi yang jelas dengan pilihan ukuran dan tingkat penekanan." code={'<Button>Continue</Button>\n<Button variant="outline">Cancel</Button>\n<Button variant="danger">Delete</Button>'}>
            <div className="demo-row"><Button>Continue</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Delete</Button></div>
            <Separator className="preview-divider" />
            <div className="demo-row"><Button size="sm">Small</Button><Button size="md">Default</Button><Button size="lg">Large</Button><Button disabled>Disabled</Button></div>
          </ComponentSection>

          <ComponentSection id="input" name="Input" description="Kontrol teks dengan state default, disabled, dan invalid." code={'<Label htmlFor="email">Email address</Label>\n<Input id="email" type="email" placeholder="you@example.com" />'}>
            <div className="form-demo"><div className="field-demo"><Label htmlFor="demo-email">Email address</Label><Input id="demo-email" type="email" placeholder="you@example.com" /></div><div className="field-demo"><Label htmlFor="demo-disabled">Disabled</Label><Input id="demo-disabled" disabled placeholder="Not editable" /></div><div className="field-demo"><Label htmlFor="demo-invalid">Invalid state</Label><Input id="demo-invalid" invalid placeholder="Check this value" /></div></div>
          </ComponentSection>
          <ComponentSection id="input-group" name="Input group" description="Menggabungkan input dengan prefix atau suffix teks yang opsional." code={'<InputGroup>\n  <InputGroupAddon>https://</InputGroupAddon>\n  <Input aria-label="Website address" placeholder="example.com" />\n  <InputGroupAddon>.com</InputGroupAddon>\n</InputGroup>'}>
            <div className="input-group-demo"><InputGroup><InputGroupAddon>https://</InputGroupAddon><Input aria-label="Website address" placeholder="example.com" /><InputGroupAddon>.com</InputGroupAddon></InputGroup></div>
          </ComponentSection>

          <ComponentSection id="textarea" name="Textarea" description="Ruang untuk jawaban panjang dengan tinggi yang bisa disesuaikan." code={'<Textarea placeholder="Write your notes..." />'}>
            <div className="field-demo textarea-demo"><Label htmlFor="demo-notes">Notes</Label><Textarea id="demo-notes" placeholder="Write your notes..." /></div>
          </ComponentSection>

          <ComponentSection id="label" name="Label" description="Label yang terhubung secara semantik dengan kontrol form." code={'<Label htmlFor="company">Company name</Label>\n<Input id="company" />'}>
            <div className="field-demo label-demo"><Label htmlFor="demo-company">Company name</Label><Input id="demo-company" placeholder="Acme Inc." /></div>
          </ComponentSection>

          <ComponentSection id="badge" name="Badge" description="Penanda status ringkas dengan variasi semantik." code={'<Badge variant="success">Active</Badge>\n<Badge variant="warning">Pending</Badge>'}>
            <div className="demo-row"><Badge>New</Badge><Badge variant="secondary">Draft</Badge><Badge variant="outline">Archived</Badge><Badge variant="accent">Featured</Badge><Badge variant="success">Active</Badge><Badge variant="warning">Pending</Badge><Badge variant="danger">Overdue</Badge></div>
          </ComponentSection>

          <ComponentSection id="card" name="Card" description="Surface fleksibel untuk mengelompokkan konten terkait." code={'<Card>\n  <CardHeader>\n    <CardTitle>Workspace</CardTitle>\n    <CardDescription>Manage your team.</CardDescription>\n  </CardHeader>\n  <CardContent>12 members</CardContent>\n</Card>'}>
            <Card className="demo-card"><CardHeader><CardTitle>Workspace</CardTitle><CardDescription>Manage your team and billing.</CardDescription></CardHeader><CardContent><div className="member-line"><span className="avatar-stack"><i>AW</i><i>MK</i><i>JL</i></span><span>12 members</span></div></CardContent><CardFooter><Button variant="outline" size="sm">Manage workspace</Button></CardFooter></Card>
          </ComponentSection>

          <ComponentSection id="separator" name="Separator" description="Garis pemisah horizontal atau vertikal untuk menyusun konten." code={'<div>General settings</div>\n<Separator />\n<div>Team members</div>'}>
            <div className="separator-demo"><span>General settings</span><Separator /><span>Team members</span><Separator orientation="vertical" className="vertical-separator" /><span>Billing</span></div>
          </ComponentSection>
          <ComponentSection id="tabs" name="Tabs" description="Pindah di antara panel yang saling berkaitan." code={'<Tabs defaultValue="account">\n  <TabsList>\n    <TabsTrigger value="account">Account</TabsTrigger>\n    <TabsTrigger value="security">Security</TabsTrigger>\n  </TabsList>\n  <TabsContent value="account">Account settings</TabsContent>\n</Tabs>'}>
            <Tabs defaultValue="account"><TabsList><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="security">Security</TabsTrigger><TabsTrigger value="billing">Billing</TabsTrigger></TabsList><TabsContent value="account">Update your personal profile and preferences.</TabsContent><TabsContent value="security">Manage password and sign-in options.</TabsContent><TabsContent value="billing">View plans, invoices, and payment methods.</TabsContent></Tabs>
          </ComponentSection>
          <ComponentSection id="dialog" name="Dialog" description="Dialog modal dengan focus management dan keyboard behavior dari Base UI." code={'<Dialog>\n  <DialogTrigger>Open dialog</DialogTrigger>\n  <DialogContent>\n    <DialogTitle>Confirm changes</DialogTitle>\n    <DialogDescription>Your changes will be saved.</DialogDescription>\n  </DialogContent>\n</Dialog>'}>
            <Dialog><DialogTrigger className="rounded-ui-md bg-primary text-primary-foreground h-10 px-4 text-sm font-medium">Open dialog</DialogTrigger><DialogContent><DialogTitle>Confirm changes</DialogTitle><DialogDescription>Your updates will be applied to this workspace.</DialogDescription><div className="dialog-actions"><Button variant="outline">Cancel</Button><Button>Save changes</Button></div></DialogContent></Dialog>
          </ComponentSection>
          <ComponentSection id="dropdown-menu" name="Dropdown menu" description="Menu tindakan yang dapat dibuka dengan mouse atau keyboard." code={'<DropdownMenu>\n  <DropdownMenuTrigger>Options</DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuItem>Edit profile</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>'}>
            <DropdownMenu><DropdownMenuTrigger className="rounded-ui-md border-border bg-background text-foreground h-9 border px-3 text-sm">Options⌄</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Edit profile</DropdownMenuItem><DropdownMenuItem>Manage team</DropdownMenuItem><DropdownMenuItem>Billing</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem>Sign out</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          </ComponentSection>
          <ComponentSection id="tooltip" name="Tooltip" description="Konteks ringkas yang muncul saat hover atau fokus." code={'<TooltipProvider>\n  <Tooltip>\n    <TooltipTrigger>Hover me</TooltipTrigger>\n    <TooltipContent>Helpful context</TooltipContent>\n  </Tooltip>\n</TooltipProvider>'}>
            <TooltipProvider><Tooltip><TooltipTrigger className="rounded-ui-md border-border bg-background text-foreground h-9 border px-3 text-sm">Hover or focus me</TooltipTrigger><TooltipContent>Helpful context for this action</TooltipContent></Tooltip></TooltipProvider>
          </ComponentSection>
          <ComponentSection id="checkbox" name="Checkbox" description="Pilihan yang bisa diaktifkan atau dinonaktifkan, dengan aksesibilitas Base UI." code={'<Checkbox aria-label="Accept terms" defaultChecked />'}>
            <div className="control-row"><Checkbox aria-label="Accept terms" defaultChecked /><Label>Accept terms and conditions</Label><Checkbox aria-label="Subscribe to updates" /><Label>Subscribe to updates</Label></div>
          </ComponentSection>
          <ComponentSection id="switch" name="Switch" description="Kontrol untuk mengubah pengaturan yang langsung berlaku." code={'<Switch aria-label="Enable notifications" defaultChecked />'}>
            <div className="control-row"><Switch aria-label="Enable notifications" defaultChecked /><Label>Enable email notifications</Label><Switch aria-label="Enable weekly report" /><Label>Weekly report</Label></div>
          </ComponentSection>
          <ComponentSection id="select" name="Select" description="Pilihan dari daftar dengan navigasi keyboard." code={'<Select defaultValue="weekly">\n  <SelectTrigger><SelectValue /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value="daily">Daily</SelectItem>\n    <SelectItem value="weekly">Weekly</SelectItem>\n  </SelectContent>\n</Select>'}>
            <div className="select-demo"><Label>Report frequency</Label><Select defaultValue="weekly"><SelectTrigger><SelectValue placeholder="Choose frequency" /></SelectTrigger><SelectContent><SelectItem value="daily">Daily</SelectItem><SelectItem value="weekly">Weekly</SelectItem><SelectItem value="monthly">Monthly</SelectItem></SelectContent></Select></div>
          </ComponentSection>
          <ComponentSection id="accordion" name="Accordion" description="Tampilkan detail tambahan tanpa memenuhi ruang halaman." code={'<Accordion>\n  <AccordionItem value="details">\n    <AccordionTrigger>Account details</AccordionTrigger>\n    <AccordionContent>Manage account settings.</AccordionContent>\n  </AccordionItem>\n</Accordion>'}>
            <Accordion className="accordion-demo"><AccordionItem value="profile"><AccordionTrigger>Profile information</AccordionTrigger><AccordionContent>Manage your name, email address, and profile preferences.</AccordionContent></AccordionItem><AccordionItem value="billing"><AccordionTrigger>Billing and plans</AccordionTrigger><AccordionContent>Review your current plan, payment method, and invoices.</AccordionContent></AccordionItem></Accordion>
          </ComponentSection>
          <ComponentSection id="avatar" name="Avatar" description="Identitas visual dengan fallback saat gambar tidak tersedia." code={'<Avatar className="size-10 rounded-full">\n  <AvatarFallback>AW</AvatarFallback>\n</Avatar>'}>
            <div className="avatar-demo"><AvatarGroup aria-label="Project contributors"><Avatar className="size-10 rounded-full"><AvatarFallback>AW</AvatarFallback></Avatar><Avatar className="size-10 rounded-full"><AvatarFallback>MK</AvatarFallback></Avatar><Avatar className="size-10 rounded-full"><AvatarFallback>JL</AvatarFallback></Avatar><AvatarGroupCount aria-label="2 more contributors">+2</AvatarGroupCount></AvatarGroup></div>
          </ComponentSection>
          <ComponentSection id="table" name="Table" description="Tabel semantik dengan scroll horizontal untuk data yang lebar." code={'<Table>\n  <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>\n  <TableBody><TableRow><TableCell>Olivia Martin</TableCell></TableRow></TableBody>\n</Table>'}>
            <Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Olivia Martin</TableCell><TableCell><Badge variant="success">Paid</Badge></TableCell><TableCell className="text-right">$1,250.00</TableCell></TableRow><TableRow><TableCell>Jackson Lee</TableCell><TableCell><Badge variant="warning">Pending</Badge></TableCell><TableCell className="text-right">$830.00</TableCell></TableRow><TableRow><TableCell>Isabella Nguyen</TableCell><TableCell><Badge variant="success">Paid</Badge></TableCell><TableCell className="text-right">$2,410.00</TableCell></TableRow></TableBody></Table>
          </ComponentSection>
          <ComponentSection id="progress" name="Progress" description="Representasi visual untuk progres suatu tugas atau proses." code={'<Progress value={64} aria-label="Upload progress" />'}>
            <div className="progress-demo"><div className="progress-label"><span>Storage used</span><span>64%</span></div><Progress value={64} aria-label="Storage used" /></div>
          </ComponentSection>
          <ComponentSection id="skeleton" name="Skeleton" description="Placeholder konten saat data sedang dimuat." code={'<Skeleton className="h-4 w-40" />'}>
            <div className="skeleton-demo"><Skeleton className="size-10 rounded-full" /><div className="skeleton-lines"><Skeleton className="h-3 w-40" /><Skeleton className="h-3 w-28" /></div></div>
          </ComponentSection>
          <ComponentSection id="alert" name="Alert" description="Pesan status dengan tingkat urgensi yang jelas." code={'<Alert variant="success">\n  <AlertTitle>Changes saved</AlertTitle>\n  <AlertDescription>Your settings are up to date.</AlertDescription>\n</Alert>'}>
            <div className="alert-demo"><Alert variant="success"><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your settings are up to date.</AlertDescription></Alert><Alert variant="warning"><AlertTitle>Storage almost full</AlertTitle><AlertDescription>You have used 90% of your available storage.</AlertDescription></Alert></div>
          </ComponentSection>
          <ComponentSection id="popover" name="Popover" description="Panel kecil untuk pilihan tambahan atau input kontekstual." code={'<Popover>\n  <PopoverTrigger>Open filters</PopoverTrigger>\n  <PopoverContent>\n    <PopoverTitle>Quick filters</PopoverTitle>\n    <PopoverDescription>Choose what to display.</PopoverDescription>\n  </PopoverContent>\n</Popover>'}>
            <Popover><PopoverTrigger className="rounded-ui-md border-border bg-background text-foreground h-9 border px-3 text-sm">Open filters</PopoverTrigger><PopoverContent><PopoverTitle>Quick filters</PopoverTitle><PopoverDescription>Choose what to display in your report.</PopoverDescription></PopoverContent></Popover>
          </ComponentSection>
          <ComponentSection id="radio-group" name="Radio group" description="Pilih satu opsi dari beberapa pilihan yang saling eksklusif." code={'<RadioGroup defaultValue="comfortable">\n  <RadioGroupItem value="compact" aria-label="Compact" /> Compact\n  <RadioGroupItem value="comfortable" aria-label="Comfortable" /> Comfortable\n</RadioGroup>'}>
            <RadioGroup defaultValue="comfortable" className="max-w-xs"><div className="radio-option"><RadioGroupItem value="compact" aria-label="Compact" /><Label>Compact spacing</Label></div><div className="radio-option"><RadioGroupItem value="comfortable" aria-label="Comfortable" /><Label>Comfortable spacing</Label></div><div className="radio-option"><RadioGroupItem value="spacious" aria-label="Spacious" /><Label>Spacious spacing</Label></div></RadioGroup>
          </ComponentSection>
          <ComponentSection id="toggle-group" name="Toggle group" description="Pilihan tampilan ringkas dengan satu atau beberapa nilai aktif." code={'<ToggleGroup defaultValue={["grid"]} aria-label="View mode">\n  <ToggleGroupItem value="list">List</ToggleGroupItem>\n  <ToggleGroupItem value="grid">Grid</ToggleGroupItem>\n</ToggleGroup>'}>
            <ToggleGroup defaultValue={["grid"]} aria-label="View mode"><ToggleGroupItem value="list">List</ToggleGroupItem><ToggleGroupItem value="grid">Grid</ToggleGroupItem><ToggleGroupItem value="board">Board</ToggleGroupItem></ToggleGroup>
          </ComponentSection>
          <ComponentSection id="breadcrumb" name="Breadcrumb" description="Menunjukkan posisi halaman dalam hierarki navigasi." code={'<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href="#">Home</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>'}>
            <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#getting-started">Workspace</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink href="#card">Settings</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Members</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
          </ComponentSection>
          <ComponentSection id="field" name="Field" description="Field menghubungkan label, deskripsi, dan pesan validasi dengan kontrol form." code={'<Field name="email">\n  <FieldLabel>Email</FieldLabel>\n  <Input type="email" />\n  <FieldDescription>Work email preferred.</FieldDescription>\n  <FieldError />\n</Field>'}>
            <Field name="email" className="field-doc"><FieldLabel>Email address</FieldLabel><Input type="email" placeholder="you@company.com" /><FieldDescription>Use your work email address.</FieldDescription><FieldError /></Field>
          </ComponentSection>
          <ComponentSection id="slider" name="Slider" description="Atur nilai dalam rentang dengan mouse, keyboard, atau sentuhan." code={'<Slider defaultValue={35} min={0} max={100} aria-label="Volume" />'}>
            <Slider className="slider-doc" defaultValue={35} min={0} max={100} aria-label="Volume" />
          </ComponentSection>
          <ComponentSection id="number-field" name="Number field" description="Input angka dengan tombol increment dan decrement." code={'<NumberField defaultValue={2} min={1} max={10}>\n  <NumberFieldGroup>\n    <NumberFieldDecrement />\n    <NumberFieldInput aria-label="Seats" />\n    <NumberFieldIncrement />\n  </NumberFieldGroup>\n</NumberField>'}>
            <NumberField defaultValue={2} min={1} max={10} className="number-doc"><NumberFieldGroup><NumberFieldDecrement aria-label="Decrease seats" /><NumberFieldInput aria-label="Seats" /><NumberFieldIncrement aria-label="Increase seats" /></NumberFieldGroup></NumberField>
          </ComponentSection>
          <ComponentSection id="collapsible" name="Collapsible" description="Tampilkan atau sembunyikan bagian konten secara interaktif." code={'<Collapsible>\n  <CollapsibleTrigger>Show details</CollapsibleTrigger>\n  <CollapsibleContent>Additional information.</CollapsibleContent>\n</Collapsible>'}>
            <Collapsible className="collapsible-doc"><CollapsibleTrigger>Show additional details</CollapsibleTrigger><CollapsibleContent className="collapsible-panel">More information is available when you need it.</CollapsibleContent></Collapsible>
          </ComponentSection>
          <ComponentSection id="alert-dialog" name="Alert dialog" description="Konfirmasi tindakan penting sebelum dijalankan." code={'<AlertDialog>\n  <AlertDialogTrigger>Delete project</AlertDialogTrigger>\n  <AlertDialogContent>\n    <AlertDialogHeader>\n      <AlertDialogTitle>Delete project?</AlertDialogTitle>\n      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>\n    </AlertDialogHeader>\n    <AlertDialogFooter>\n      <AlertDialogCancel>Cancel</AlertDialogCancel>\n      <AlertDialogAction variant="danger">Delete</AlertDialogAction>\n    </AlertDialogFooter>\n  </AlertDialogContent>\n</AlertDialog>'}>
            <AlertDialog><AlertDialogTrigger className="rounded-ui-md bg-danger text-danger-foreground h-10 px-4 text-sm font-medium">Delete project</AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete project?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone. All project data will be removed permanently.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction variant="danger">Delete project</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
          </ComponentSection>
          <ComponentSection id="sheet" name="Sheet" description="Panel samping untuk pengaturan atau detail yang lebih panjang." code={'<Sheet>\n  <SheetTrigger>Open sheet</SheetTrigger>\n  <SheetContent>\n    <SheetHeader>\n      <SheetTitle>Workspace settings</SheetTitle>\n      <SheetDescription>Update how your team works.</SheetDescription>\n    </SheetHeader>\n    <SheetFooter>\n      <SheetClose>Cancel</SheetClose>\n      <Button>Save changes</Button>\n    </SheetFooter>\n  </SheetContent>\n</Sheet>'}>
            <div className="demo-row"><Sheet><SheetTrigger className="rounded-ui-md border-border bg-background text-foreground h-10 border px-4 text-sm font-medium">Open sheet</SheetTrigger><SheetContent><SheetHeader><SheetTitle>Workspace settings</SheetTitle><SheetDescription>Update how your team works and who can access this workspace.</SheetDescription></SheetHeader><SheetFooter><SheetClose className="rounded-ui-md border-border text-foreground hover:bg-muted h-10 border px-4 text-sm font-medium">Cancel</SheetClose><Button>Save changes</Button></SheetFooter></SheetContent></Sheet><Sheet><SheetTrigger className="rounded-ui-md border-border bg-background text-foreground h-10 border px-4 text-sm font-medium">Open from left</SheetTrigger><SheetContent side="left"><SheetHeader><SheetTitle>Navigation</SheetTitle><SheetDescription>Jump to another section of your workspace.</SheetDescription></SheetHeader></SheetContent></Sheet></div>
          </ComponentSection>
          <ComponentSection id="scroll-area" name="Scroll area" description="Area gulir dengan scrollbar ringan yang mengikuti tema." code={'<ScrollArea className="h-40 w-full max-w-md">\n  <div className="p-4">Long content goes here.</div>\n</ScrollArea>'}>
            <ScrollArea className="scroll-demo"><div className="scroll-content"><p>Scroll areas keep long content contained without changing the surrounding layout.</p><p>Custom scrollbars stay out of the way until the user starts scrolling or hovers over the region.</p><p>Keyboard navigation and native scrolling behavior are preserved.</p><p>Use a fixed height or max height so the overflow state has a clear boundary.</p></div></ScrollArea>
          </ComponentSection>
          <ComponentSection id="toast" name="Toast" description="Notifikasi singkat untuk hasil tindakan pengguna." code={'<ToastProvider>\n  <App />\n  <Toaster />\n</ToastProvider>\n\nconst { add } = useToastManager();\nadd({ title: "Changes saved", description: "Your settings are up to date." });'}>
            <ToastDemo />
          </ComponentSection>
          <ComponentSection id="pagination" name="Pagination" description="Navigasi halaman untuk tabel dan daftar data." code={'<Pagination>\n  <PaginationContent>\n    <PaginationItem><PaginationPrevious href="#page-1" /></PaginationItem>\n    <PaginationItem><PaginationLink href="#page-1">1</PaginationLink></PaginationItem>\n    <PaginationItem><PaginationLink href="#page-2" isActive>2</PaginationLink></PaginationItem>\n    <PaginationItem><PaginationEllipsis /></PaginationItem>\n    <PaginationItem><PaginationNext href="#page-3" /></PaginationItem>\n  </PaginationContent>\n</Pagination>'}>
            <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#pagination" /></PaginationItem><PaginationItem><PaginationLink href="#pagination">1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#pagination" isActive>2</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#pagination">3</PaginationLink></PaginationItem><PaginationItem><PaginationEllipsis /></PaginationItem><PaginationItem><PaginationLink href="#pagination">8</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#pagination" /></PaginationItem></PaginationContent></Pagination>
          </ComponentSection>
          <ComponentSection id="combobox" name="Combobox" description="Cari dan pilih satu item dari daftar yang bisa difilter." code={'<Combobox items={fruits} itemToStringLabel={(item) => item.label}>\n  <ComboboxInputGroup>\n    <ComboboxInput aria-label="Choose a fruit" placeholder="Search fruits…" />\n  </ComboboxInputGroup>\n  <ComboboxContent>\n    {fruits.map((fruit) => (\n      <ComboboxItem key={fruit.value} value={fruit}>\n        {fruit.label}\n      </ComboboxItem>\n    ))}\n  </ComboboxContent>\n</Combobox>'}>
            <Combobox items={[{ label: "Apple", value: "apple" }, { label: "Banana", value: "banana" }, { label: "Mango", value: "mango" }, { label: "Orange", value: "orange" }]} itemToStringLabel={(item: { label: string }) => item.label}>
              <ComboboxInputGroup><ComboboxInput aria-label="Choose a fruit" placeholder="Search fruits…" /></ComboboxInputGroup>
              <ComboboxContent>{(item: { label: string; value: string }) => <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>}</ComboboxContent>
            </Combobox>
          </ComponentSection>
          <ComponentSection id="meter" name="Meter" description="Menampilkan progress non-interaktif atau kapasitas yang terukur." code={'<Meter label="Storage used" value={72} max={100} variant="warning" />'}>
            <div className="meter-demo"><Meter label="Storage used" value={72} max={100} variant="warning" /><Meter label="Monthly target" value={18} max={24} variant="success" /></div>
          </ComponentSection>
          <ComponentSection id="toolbar" name="Toolbar" description="Kumpulan aksi terkait dengan navigasi keyboard yang efisien." code={'<Toolbar aria-label="Text formatting">\n  <ToolbarGroup aria-label="Text style">\n    <ToolbarButton aria-label="Bold">B</ToolbarButton>\n    <ToolbarButton aria-label="Italic">I</ToolbarButton>\n  </ToolbarGroup>\n  <ToolbarSeparator />\n  <ToolbarButton aria-label="Add link">Link</ToolbarButton>\n</Toolbar>'}>
            <Toolbar aria-label="Text formatting"><ToolbarGroup aria-label="Text style"><ToolbarButton aria-label="Bold"><strong>B</strong></ToolbarButton><ToolbarButton aria-label="Italic"><em>I</em></ToolbarButton><ToolbarButton aria-label="Underline"><u>U</u></ToolbarButton></ToolbarGroup><ToolbarSeparator /><ToolbarButton aria-label="Add link">Link</ToolbarButton></Toolbar>
          </ComponentSection>
          <ComponentSection id="context-menu" name="Context menu" description="Menu aksi kontekstual yang dibuka dengan klik kanan atau keyboard." code={'<ContextMenu>\n  <ContextMenuTrigger>Right-click this card</ContextMenuTrigger>\n  <ContextMenuContent>\n    <ContextMenuItem>Rename</ContextMenuItem>\n    <ContextMenuItem>Duplicate</ContextMenuItem>\n    <ContextMenuSeparator />\n    <ContextMenuItem>Delete</ContextMenuItem>\n  </ContextMenuContent>\n</ContextMenu>'}>
            <ContextMenu><ContextMenuTrigger className="context-demo">Right-click this card</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Rename</ContextMenuItem><ContextMenuItem>Duplicate</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem>Delete</ContextMenuItem></ContextMenuContent></ContextMenu>
          </ComponentSection>
          <ComponentSection id="otp-field" name="OTP field" description="Input kode verifikasi satu karakter per slot dengan dukungan paste." code={'<OTPField length={6} aria-label="Verification code">\n  <OTPFieldInput />\n  <OTPFieldInput />\n  <OTPFieldInput />\n  <OTPFieldSeparator />\n  <OTPFieldInput />\n  <OTPFieldInput />\n  <OTPFieldInput />\n</OTPField>'}>
            <OTPField length={6} aria-label="Verification code"><OTPFieldInput /><OTPFieldInput /><OTPFieldInput /><OTPFieldSeparator /><OTPFieldInput /><OTPFieldInput /><OTPFieldInput /></OTPField>
          </ComponentSection>
          <ComponentSection id="autocomplete" name="Autocomplete" description="Saran pilihan saat pengguna mengetik, tanpa memaksa pilihan dari daftar." code={'<Autocomplete items={tags} itemToStringValue={(tag) => tag.label}>\n  <AutocompleteInput aria-label="Search tags" placeholder="Type a tag…" />\n  <AutocompleteContent>\n    <AutocompleteItem value={tags[0]}>{tags[0].label}</AutocompleteItem>\n    <AutocompleteItem value={tags[1]}>{tags[1].label}</AutocompleteItem>\n  </AutocompleteContent>\n</Autocomplete>'}>
            <div className="autocomplete-demo"><Autocomplete items={[{ label: "Design", value: "design" }, { label: "Engineering", value: "engineering" }, { label: "Operations", value: "operations" }]} itemToStringValue={(tag: { label: string; value: string }) => tag.label}><AutocompleteInputGroup><AutocompleteInput aria-label="Search tags" placeholder="Type a team…" /></AutocompleteInputGroup><AutocompleteContent><AutocompleteItem value={{ label: "Design", value: "design" }}>Design</AutocompleteItem><AutocompleteItem value={{ label: "Engineering", value: "engineering" }}>Engineering</AutocompleteItem><AutocompleteItem value={{ label: "Operations", value: "operations" }}>Operations</AutocompleteItem></AutocompleteContent></Autocomplete></div>
          </ComponentSection>
          <ComponentSection id="fieldset" name="Fieldset" description="Mengelompokkan kontrol form di bawah satu legend yang terasosiasi." code={'<Fieldset>\n  <FieldsetLegend>Contact details</FieldsetLegend>\n  <Field name="email">\n    <FieldLabel>Email</FieldLabel>\n    <Input type="email" />\n  </Field>\n</Fieldset>'}>
            <Fieldset className="fieldset-demo"><FieldsetLegend>Contact details</FieldsetLegend><Field name="contact-email" className="field-doc"><FieldLabel>Email address</FieldLabel><Input type="email" placeholder="you@company.com" /></Field><Field name="contact-role" className="field-doc"><FieldLabel>Role</FieldLabel><Input placeholder="e.g. Product designer" /></Field></Fieldset>
          </ComponentSection>
          <ComponentSection id="menubar" name="Menubar" description="Menu tingkat aplikasi dengan perpindahan antar-menu menggunakan keyboard." code={'<Menubar aria-label="Application menu">\n  <MenubarMenu>\n    <MenubarTrigger>File</MenubarTrigger>\n    <MenubarContent>\n      <MenubarItem>New project</MenubarItem>\n      <MenubarItem>Open…</MenubarItem>\n      <MenubarSeparator />\n      <MenubarItem>Settings</MenubarItem>\n    </MenubarContent>\n  </MenubarMenu>\n</Menubar>'}>
            <Menubar aria-label="Application menu"><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New project</MenubarItem><MenubarItem>Open…</MenubarItem><MenubarSeparator /><MenubarItem>Settings</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>Edit</MenubarTrigger><MenubarContent><MenubarItem>Undo</MenubarItem><MenubarItem>Redo</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>View</MenubarTrigger><MenubarContent><MenubarItem>Zoom in</MenubarItem><MenubarItem>Zoom out</MenubarItem></MenubarContent></MenubarMenu></Menubar>
          </ComponentSection>
          <ComponentSection id="navigation-menu" name="Navigation menu" description="Navigasi situs dengan panel dropdown yang tetap ramah keyboard." code={'<NavigationMenu>\n  <NavigationMenuList>\n    <NavigationMenuItem>\n      <NavigationMenuTrigger>Products</NavigationMenuTrigger>\n      <NavigationMenuContent>\n        <NavigationMenuLink href="#overview">Overview</NavigationMenuLink>\n        <NavigationMenuLink href="#integrations">Integrations</NavigationMenuLink>\n      </NavigationMenuContent>\n    </NavigationMenuItem>\n  </NavigationMenuList>\n</NavigationMenu>'}>
            <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Products</NavigationMenuTrigger><NavigationMenuContent><div className="navigation-links"><NavigationMenuLink href="#getting-started"><strong>Overview</strong><span>Explore the component library.</span></NavigationMenuLink><NavigationMenuLink href="#components"><strong>Components</strong><span>Browse controls and patterns.</span></NavigationMenuLink></div></NavigationMenuContent></NavigationMenuItem><NavigationMenuItem><NavigationMenuTrigger>Resources</NavigationMenuTrigger><NavigationMenuContent><div className="navigation-links"><NavigationMenuLink href="#getting-started"><strong>Getting started</strong><span>Install and use walidui.</span></NavigationMenuLink></div></NavigationMenuContent></NavigationMenuItem><NavigationMenuItem><NavigationMenuLink href="https://github.com/walidsj/walid-ui">GitHub</NavigationMenuLink></NavigationMenuItem></NavigationMenuList><NavigationMenuPortal><NavigationMenuPositioner sideOffset={4} className="z-50"><NavigationMenuPopup><NavigationMenuViewport /></NavigationMenuPopup></NavigationMenuPositioner></NavigationMenuPortal></NavigationMenu>
          </ComponentSection>
          <ComponentSection id="checkbox-group" name="Checkbox group" description="Kelola nilai beberapa checkbox yang berbagi state." code={'<CheckboxGroup defaultValue={["email"]} aria-label="Notification channels">\n  <label><Checkbox value="email" /> Email updates</label>\n  <label><Checkbox value="sms" /> SMS alerts</label>\n</CheckboxGroup>'}>
            <CheckboxGroup defaultValue={["email"]} aria-label="Notification channels" className="checkbox-group-demo"><label><Checkbox value="email" /> Email updates</label><label><Checkbox value="sms" /> SMS alerts</label><label><Checkbox value="weekly" /> Weekly summary</label></CheckboxGroup>
          </ComponentSection>
          <ComponentSection id="preview-card" name="Preview card" description="Tampilkan konteks tautan saat pointer diarahkan atau fokus keyboard." code={'<PreviewCard>\n  <PreviewCardTrigger href="https://example.com">Project handbook</PreviewCardTrigger>\n  <PreviewCardContent>\n    <strong>Project handbook</strong>\n    <p>Guides and resources for the team.</p>\n  </PreviewCardContent>\n</PreviewCard>'}>
            <p className="preview-card-demo">Baca <PreviewCard><PreviewCardTrigger href="https://example.com" target="_blank">project handbook</PreviewCardTrigger><PreviewCardContent><strong>Project handbook</strong><p>Guides, standards, and useful resources for your team.</p></PreviewCardContent></PreviewCard> untuk panduan tim dan standar kerja.</p>
          </ComponentSection>
          <ComponentSection id="drawer" name="Drawer" description="Panel bawah dengan gesture swipe untuk konten atau aksi kontekstual." code={'<Drawer>\n  <DrawerTrigger>Open drawer</DrawerTrigger>\n  <DrawerContent>\n    <DrawerHeader>\n      <DrawerTitle>Share report</DrawerTitle>\n      <DrawerDescription>Choose how to share this report.</DrawerDescription>\n    </DrawerHeader>\n    <DrawerFooter><DrawerClose>Done</DrawerClose></DrawerFooter>\n  </DrawerContent>\n</Drawer>'}>
            <Drawer><DrawerTrigger className="rounded-ui-md border-border bg-background text-foreground h-10 border px-4 text-sm font-medium">Open drawer</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Share report</DrawerTitle><DrawerDescription>Choose how you want to share this report with your team.</DrawerDescription></DrawerHeader><div className="drawer-options"><Button variant="outline">Copy link</Button><Button variant="outline">Invite by email</Button></div><DrawerFooter><DrawerClose className="rounded-ui-md border-border text-foreground hover:bg-muted h-10 border px-4 text-sm font-medium">Done</DrawerClose></DrawerFooter></DrawerContent></Drawer>
          </ComponentSection>
          <ComponentSection id="toggle" name="Toggle" description="Tombol dua-keadaan untuk mengaktifkan preferensi atau mode." code={'<Toggle aria-label="Enable notifications" defaultPressed>Notifications</Toggle>'}>
            <Toggle aria-label="Enable notifications" defaultPressed>Notifications</Toggle>
          </ComponentSection>
          <ComponentSection id="form" name="Form" description="Form HTML dengan pengumpulan nilai dan validasi terintegrasi Base UI." code={'<Form onFormSubmit={(values) => save(values)}>\n  <Field name="email">\n    <FieldLabel>Email</FieldLabel>\n    <Input type="email" required />\n    <FieldError />\n  </Field>\n  <Button type="submit">Save</Button>\n</Form>'}>
            <Form className="form-demo" onFormSubmit={(values) => window.alert(`Submitted: ${JSON.stringify(values)}`)}><Field name="email"><FieldLabel>Email address</FieldLabel><Input type="email" placeholder="you@example.com" required /><FieldError /></Field><Button type="submit">Save</Button></Form>
          </ComponentSection>
          <ComponentSection id="container" name="Container" description="Membatasi lebar konten dan mempertahankan padding responsif di tepi viewport." code={'<Container>\n  <main>Page content</main>\n</Container>'}>
            <div className="container-demo"><Container><div>Content stays centered with responsive side padding.</div></Container></div>
          </ComponentSection>
          <ComponentSection id="radio" name="Radio" description="Kontrol pilihan tunggal yang dapat digunakan sendiri atau di dalam RadioGroup." code={'<RadioGroup name="density" defaultValue="comfortable">\n  <label><Radio value="comfortable" /> Comfortable</label>\n  <label><Radio value="compact" /> Compact</label>\n</RadioGroup>'}>
            <RadioGroup name="density" defaultValue="comfortable" className="radio-demo"><label><Radio value="comfortable" /> Comfortable</label><label><Radio value="compact" /> Compact</label></RadioGroup>
          </ComponentSection>
          <ComponentSection id="aspect-ratio" name="Aspect ratio" description="Menjaga rasio media tetap konsisten pada berbagai lebar layout." code={'<AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">\n  <img src="/cover.jpg" alt="Project cover" className="size-full object-cover" />\n</AspectRatio>'}>
            <AspectRatio ratio={16 / 9} aria-label="Project cover preview" className="aspect-demo"><span>16:9 media preview</span></AspectRatio>
          </ComponentSection>
          <ComponentSection id="kbd" name="Keyboard key" description="Menampilkan label tombol keyboard secara semantik, misalnya shortcut." code={'<span>Open search <Kbd>⌘</Kbd> <Kbd>K</Kbd></span>'}>
            <p className="kbd-demo">Open search <Kbd>⌘</Kbd> <Kbd>K</Kbd></p>
          </ComponentSection>
          <ComponentSection id="empty" name="Empty state" description="Pesan dan arahan yang jelas saat belum ada konten untuk ditampilkan." code={'<Empty>\n  <EmptyTitle>No reports yet</EmptyTitle>\n  <EmptyDescription>Create your first report to see it here.</EmptyDescription>\n  <Button>Create report</Button>\n</Empty>'}>
            <Empty className="empty-demo"><EmptyTitle>No reports yet</EmptyTitle><EmptyDescription>Create your first report to see it here.</EmptyDescription><Button size="sm">Create report</Button></Empty>
          </ComponentSection>
          <ComponentSection id="inline-code" name="Inline code" description="Menandai nama package, properti, atau perintah di dalam teks." code={'<p>Install with <InlineCode>npm install @walidsj/react-ui</InlineCode>.</p>'}>
            <p className="inline-code-demo">Import the <InlineCode>@walidsj/react-ui</InlineCode> package and use the <InlineCode>Button</InlineCode> component.</p>
          </ComponentSection>
          <ComponentSection id="spinner" name="Spinner" description="Indikator proses yang sedang berlangsung dengan label status aksesibel." code={'<Spinner size="md" label="Saving changes" />'}>
            <div className="spinner-demo"><Spinner size="sm" /><Spinner size="md" /><Spinner size="lg" label="Loading preview" /></div>
          </ComponentSection>
          <ComponentSection id="button-group" name="Button group" description="Mengelompokkan aksi yang saling berkaitan dalam tata letak horizontal atau vertikal." code={'<ButtonGroup aria-label="Document actions">\n  <Button>Save</Button>\n  <Button variant="outline">Cancel</Button>\n</ButtonGroup>'}>
            <ButtonGroup aria-label="Document actions"><Button>Save</Button><Button variant="outline">Cancel</Button></ButtonGroup>
          </ComponentSection>
          <ComponentSection id="visually-hidden" name="Visually hidden" description="Teks bantu yang tetap terbaca teknologi bantu dan dapat ditampilkan saat fokus keyboard." code={'<Button aria-label="Close dialog">\n  <CloseIcon />\n  <VisuallyHidden>Close</VisuallyHidden>\n</Button>'}>
            <Button variant="outline" aria-label="Close dialog"><span aria-hidden="true">×</span><VisuallyHidden>Close dialog</VisuallyHidden></Button>
          </ComponentSection>
          <ComponentSection id="sidebar" name="Sidebar" description="Area navigasi samping yang dapat dikomposisikan dengan konten dan aksi aplikasi." code={'<Sidebar aria-label="Main navigation">\n  <SidebarHeader>Workspace</SidebarHeader>\n  <SidebarContent>\n    <SidebarGroup>\n      <SidebarGroupLabel>Workspace</SidebarGroupLabel>\n      <SidebarMenu>\n        <SidebarMenuItem>\n          <SidebarMenuButton href="/overview" aria-current="page">Overview</SidebarMenuButton>\n        </SidebarMenuItem>\n      </SidebarMenu>\n    </SidebarGroup>\n  </SidebarContent>\n  <SidebarFooter>Account</SidebarFooter>\n</Sidebar>'}>
            <div className="sidebar-demo"><Sidebar aria-label="Main navigation"><SidebarHeader><strong>Northstar</strong></SidebarHeader><SidebarContent><SidebarGroup><SidebarGroupLabel>Workspace</SidebarGroupLabel><SidebarMenu><SidebarMenuItem><SidebarMenuButton href="#overview" aria-current="page">Overview</SidebarMenuButton></SidebarMenuItem><SidebarMenuItem><SidebarMenuButton href="#projects">Projects</SidebarMenuButton></SidebarMenuItem><SidebarMenuItem><SidebarMenuButton href="#reports">Reports</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarGroup><SidebarGroup><SidebarGroupLabel>Manage</SidebarGroupLabel><SidebarMenu><SidebarMenuItem><SidebarMenuButton href="#settings">Settings</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarGroup></SidebarContent><SidebarFooter>Signed in as <strong>Olivia</strong></SidebarFooter></Sidebar></div>
          </ComponentSection>
          <ComponentSection id="icon-button" name="Icon button" description="Tombol aksi ringkas dengan nama aksesibel yang wajib diberikan." code={'<IconButton aria-label="Close dialog" variant="outline">\n  <CloseIcon aria-hidden="true" />\n</IconButton>'}>
            <div className="demo-row"><IconButton aria-label="Close dialog" variant="outline">×</IconButton><IconButton aria-label="More actions" variant="ghost">•••</IconButton><IconButton aria-label="Add item" size="sm">+</IconButton></div>
          </ComponentSection>
          <ComponentSection id="link" name="Link" description="Anchor berwarna tema dengan underline dan fokus keyboard yang terlihat." code={'<Link href="/docs">Read the documentation</Link>'}>
            <p className="link-demo">Need more detail? <Link href="#getting-started">Read the getting started guide</Link>.</p>
          </ComponentSection>
          <ComponentSection id="description-list" name="Description list" description="Menampilkan pasangan label dan nilai menggunakan elemen HTML semantik." code={'<DescriptionList>\n  <div><DescriptionTerm>Name</DescriptionTerm><DescriptionDetails>Olivia Martin</DescriptionDetails></div>\n  <div><DescriptionTerm>Status</DescriptionTerm><DescriptionDetails>Active</DescriptionDetails></div>\n</DescriptionList>'}>
            <DescriptionList aria-label="Account details" className="description-list-demo"><div><DescriptionTerm>Name</DescriptionTerm><DescriptionDetails>Olivia Martin</DescriptionDetails></div><div><DescriptionTerm>Account status</DescriptionTerm><DescriptionDetails>Active</DescriptionDetails></div><div><DescriptionTerm>Member since</DescriptionTerm><DescriptionDetails>January 2024</DescriptionDetails></div></DescriptionList>
          </ComponentSection>
          <ComponentSection id="status-indicator" name="Status indicator" description="Menggabungkan dot berwarna dan label sehingga status tidak bergantung pada warna saja." code={'<StatusIndicator variant="success">Operational</StatusIndicator>'}>
            <div className="demo-row"><StatusIndicator variant="success">Operational</StatusIndicator><StatusIndicator variant="warning">Needs review</StatusIndicator><StatusIndicator variant="danger">Unavailable</StatusIndicator><StatusIndicator>Not configured</StatusIndicator></div>
          </ComponentSection>
          <footer className="page-footer"><span>walidui</span><span>Built for thoughtful interfaces.</span><a href="https://github.com/walidsj/walid-ui">GitHub ↗</a></footer>
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <ToastProvider>
    <Docs />
  </ToastProvider>,
);
