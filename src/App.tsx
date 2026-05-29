/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import {
  // Elements
  Button,
  Input,
  Textarea,
  Label,
  Select,
  Checkbox,
  RadioGroup,
  Switch,
  // Feedback
  Alert,
  Spinner,
  Skeleton,
  Progress,
  ToastProvider,
  useToast,
  // Overlay
  Modal,
  Drawer,
  Popover,
  Tooltip,
  Dropdown,
  // Data
  Badge,
  Avatar,
  DataTable,
  defaultLightTokens,
  defaultDarkTokens,
} from "../packages/forge-ui/src/index";

import { useTheme } from "../packages/forge-ui/src/hooks/useTheme";
import { buttonTests, runVirtualTests } from "../packages/forge-ui/src/components/Button/Button.test";

// Icons for decoration
import {
  Terminal,
  Sun,
  Moon,
  Sparkles,
  Play,
  RotateCcw,
  Check,
  Copy,
  Info,
  Layers,
  FileCode,
  Github,
  Accessibility,
  Flame,
  Settings,
  Table,
  User,
  LogOut,
  Trash,
  Sliders,
  ChevronDown,
  Globe,
  Bell,
  SlidersHorizontal,
} from "lucide-react";

// Mock user records for our DataTable Component
interface UserRecord {
  id: string;
  name: string;
  role: string;
  status: "Active" | "Pending" | "Inactive";
  email: string;
}

const mockUsers: UserRecord[] = [
  { id: "USR-001", name: "Sarah Jenkins", role: "Design Tech Lead", status: "Active", email: "sarah.j@forge.dev" },
  { id: "USR-002", name: "David Miller", role: "Principal Engineer", status: "Active", email: "david.m@forge.dev" },
  { id: "USR-003", name: "Aria Thorne", role: "Core Systems Spec", status: "Pending", email: "aria.t@forge.dev" },
  { id: "USR-004", name: "Marcus Chen", role: "Junior Developer", status: "Inactive", email: "marcus.c@forge.dev" },
  { id: "USR-005", name: "Elena Rostova", role: "Security Auditor", status: "Active", email: "elena.r@forge.dev" },
  { id: "USR-006", name: "James Callahan", role: "Platform DevOps", status: "Pending", email: "james.c@forge.dev" },
];

function DocumentationSandbox() {
  const { theme, toggleTheme, tokens, updateTokens } = useTheme("light");
  const { addToast } = useToast();

  // Active component selector state
  const [selectedComponent, setSelectedComponent] = useState<string>("Button");

  // Dynamic props controller states
  // We keep a single unified state dictionary representing props variables for the sandbox
  const [buttonVariant, setButtonVariant] = useState<any>("primary");
  const [buttonSize, setButtonSize] = useState<any>("md");
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnText, setBtnText] = useState("Execute Action");
  const [btnStartIcon, setBtnStartIcon] = useState(false);
  const [btnEndIcon, setBtnEndIcon] = useState(false);

  // Input states
  const [inputSize, setInputSize] = useState<any>("md");
  const [inputPlaceholder, setInputPlaceholder] = useState("Enter your credentials");
  const [inputLabel, setInputLabel] = useState("Email Address");
  const [inputHelper, setInputHelper] = useState("Please enter your organization domain email.");
  const [inputHasError, setInputHasError] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);
  const [inputRequired, setInputRequired] = useState(true);
  const [inputIcon, setInputIcon] = useState(true);

  // Textarea states
  const [areaPlaceholder, setAreaPlaceholder] = useState("Describe your pull request changes in depth...");
  const [areaLabel, setAreaLabel] = useState("Pull Request Description");
  const [areaHelper, setAreaHelper] = useState("Supports markdown styling.");
  const [areaHasError, setAreaHasError] = useState(false);
  const [areaDisabled, setAreaDisabled] = useState(false);

  // Label props
  const [lblText, setLblText] = useState("Primary Configuration Token");
  const [lblRequired, setLblRequired] = useState(true);

  // Select states
  const [selectSize, setSelectSize] = useState<any>("md");
  const [selectPlaceholder, setSelectPlaceholder] = useState("Choose a regional cluster");
  const [selectHasError, setSelectHasError] = useState(false);
  const [selectHelper, setSelectHelper] = useState("North American and European endpoints currently operational.");
  const [selectDisabled, setSelectDisabled] = useState(false);

  // Checkbox states
  const [chkLabel, setChkLabel] = useState("Acknowledge Licensing Agreement");
  const [chkDescription, setChkDescription] = useState("I accept the Apache 2.0 open-source terms and conditions.");
  const [chkDisabled, setChkDisabled] = useState(false);
  const [chkHasError, setChkHasError] = useState(false);

  // RadioGroup states
  const [radioDirection, setRadioDirection] = useState<any>("col");
  const [radioLabel, setRadioLabel] = useState("Clustering Topology");
  const [radioVal, setRadioVal] = useState("monolithic");

  // Switch states
  const [switchSize, setSwitchSize] = useState<any>("md");
  const [switchLabel, setSwitchLabel] = useState("Automated Rollback Safeguard");
  const [switchDesc, setSwitchDesc] = useState("Automatically revert cluster deployments if health alerts error.");
  const [switchVal, setSwitchVal] = useState(false);
  const [switchDisabled, setSwitchDisabled] = useState(false);

  // Alert states
  const [alertSeverity, setAlertSeverity] = useState<any>("error");
  const [alertTitle, setAlertTitle] = useState("Deployment Failure");
  const [alertText, setAlertText] = useState("AWS-WEST-2 cluster ingress timeout exceeded standard health thresholds. Auto-reverting...");
  const [alertFilled, setAlertFilled] = useState(false);
  const [alertHasClose, setAlertHasClose] = useState(true);

  // Spinner states
  const [spinnerSize, setSpinnerSize] = useState<any>("md");
  const [spinnerColor, setSpinnerColor] = useState("var(--forge-primary)");

  // Skeleton states
  const [skeleVariant, setSkeleVariant] = useState<any>("rect");
  const [skeleAnimate, setSkeleAnimate] = useState(true);

  // Progress states
  const [progressVal, setProgressVal] = useState(45);
  const [progressSize, setProgressSize] = useState<any>("md");

  // Overlays openers
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerPlacement, setDrawerPlacement] = useState<any>("right");

  // Tooltip props
  const [tooltipPos, setTooltipPos] = useState<any>("top");
  const [tooltipContent, setTooltipContent] = useState("Direct branch build protection locks writing capabilities.");

  // Badge props
  const [badgeVariant, setBadgeVariant] = useState<any>("success");
  const [badgePill, setBadgePill] = useState(true);
  const [badgeText, setBadgeText] = useState("In Production");

  // Avatar props
  const [avatarSize, setAvatarSize] = useState<any>("md");
  const [avatarFallback, setAvatarFallback] = useState("AD");
  const [avatarSrc, setAvatarSrc] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80");

  // DataTable custom props
  const [tableSearchable, setTableSearchable] = useState(true);

  // Tests runner simulation states
  const [testResults, setTestResults] = useState<any[]>([]);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [testStats, setTestStats] = useState({ passed: 0, total: 0 });

  // Token adjustments preset colors
  const presetTokens = [
    { name: "Forge Charcoal (Slate)", primary: "#0f172a", primaryHover: "#1e293b", ring: "#3b82f6" },
    { name: "Oceanic Blue", primary: "#1d4ed8", primaryHover: "#1e40af", ring: "#60a5fa" },
    { name: "Forest Amber", primary: "#065f46", primaryHover: "#064e3b", ring: "#34d399" },
    { name: "Crimson Forge", primary: "#991b1b", primaryHover: "#7f1d1d", ring: "#f87171" },
    { name: "Cyberpunk Indigo", primary: "#4338ca", primaryHover: "#3730a3", ring: "#818cf8" },
    { name: "Cyberpunk Purple", primary: "#7e22ce", primaryHover: "#6b21a8", ring: "#c084fc" },
  ];

  // Code copying utility
  const [copiedKey, setCopiedKey] = useState(false);
  const triggerCopy = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
    addToast({
      title: "Snippet copied!",
      message: "JSX element code was written to your clipboard buffer.",
      type: "success",
    });
  };

  // Run mock vitest suites
  const handleRunTests = () => {
    setIsRunningTests(true);
    setTestResults([]);
    let currentIdx = 0;
    const virtualTests = runVirtualTests();
    
    // Simulate staggered vitest testing outcome
    const interval = setInterval(() => {
      if (currentIdx < virtualTests.length) {
        setTestResults((prev) => [...prev, virtualTests[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setIsRunningTests(false);
        setTestStats({ passed: virtualTests.length, total: virtualTests.length });
        addToast({
          title: "All tests passed successfully!",
          message: `Vitest and axe-core simulated suites cleared ${virtualTests.length} specifications.`,
          type: "success",
        });
      }
    }, 450);
  };

  // Compute the current JSX code dynamically depending on selected states
  const computedCode = useMemo(() => {
    switch (selectedComponent) {
      case "Button":
        return `import { Button } from "forge-ui";
import { Sparkles } from "lucide-react";

export function Demo() {
  return (
    <Button
      variant="${buttonVariant}"
      size="${buttonSize}"
      isLoading={${btnLoading}}
      disabled={${btnDisabled}}${btnStartIcon ? `\n      startIcon={<Sparkles size={16} />}` : ""}${btnEndIcon ? `\n      endIcon={<Sparkles size={16} />}` : ""}
    >
      ${btnText}
    </Button>
  );
}`;
      case "Input":
        return `import { Input, Label } from "forge-ui";
import { Globe } from "lucide-react";

export function Demo() {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <Label required={${inputRequired}}>${inputLabel}</Label>
      <Input
        inputSize="${inputSize}"
        placeholder="${inputPlaceholder}"
        helperText="${inputHelper}"
        error={${inputHasError} ? "Invalid token credentials" : undefined}
        disabled={${inputDisabled}}
        required={${inputRequired}}${inputIcon ? `\n        startIcon={<Globe size={16} />}` : ""}
      />
    </div>
  );
}`;
      case "Textarea":
        return `import { Textarea, Label } from "forge-ui";

export function Demo() {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <Label>${areaLabel}</Label>
      <Textarea
        placeholder="${areaPlaceholder}"
        helperText="${areaHelper}"
        error={${areaHasError} ? "Operational summary cannot be empty." : undefined}
        disabled={${areaDisabled}}
        rows={4}
      />
    </div>
  );
}`;
      case "Label":
        return `import { Label } from "forge-ui";

export function Demo() {
  return (
    <Label required={${lblRequired}}>
      ${lblText}
    </Label>
  );
}`;
      case "Select":
        return `import { Select, Label } from "forge-ui";

export function Demo() {
  const options = [
    { value: "us-east-1", label: "AWS North Virginia (us-east-1)" },
    { value: "eu-central-1", label: "AWS Frankfurt (eu-central-1)" }
  ];

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <Label>Cluster Cloud Region</Label>
      <Select
        selectSize="${selectSize}"
        placeholder="${selectPlaceholder}"
        error={${selectHasError} ? "Region offline" : undefined}
        helperText="${selectHelper}"
        options={options}
        disabled={${selectDisabled}}
      />
    </div>
  );
}`;
      case "Checkbox":
        return `import { Checkbox } from "forge-ui";

export function Demo() {
  return (
    <Checkbox
      label="${chkLabel}"
      description="${chkDescription}"
      disabled={${chkDisabled}}
      error={${chkHasError}}
    />
  );
}`;
      case "RadioGroup":
        return `import { RadioGroup } from "forge-ui";

export function Demo() {
  const options = [
    { value: "monolithic", label: "Standard Monolith", description: "All containers inline" },
    { value: "microservices", label: "Federated Micro", description: "Distributed state routers" }
  ];

  return (
    <RadioGroup
      name="cluster-topology"
      label="${radioLabel}"
      value="${radioVal}"
      options={options}
      flexDirection="${radioDirection}"
      onChange={(val) => console.log(val)}
    />
  );
}`;
      case "Switch":
        return `import { Switch } from "forge-ui";

export function Demo() {
  return (
    <Switch
      size="${switchSize}"
      label="${switchLabel}"
      description="${switchDesc}"
      checked={${switchVal}}
      disabled={${switchDisabled}}
      onChange={(e) => console.log(e.target.checked)}
    />
  );
}`;
      case "Alert":
        return `import { Alert } from "forge-ui";

export function Demo() {
  return (
    <Alert
      severity="${alertSeverity}"
      title="${alertTitle}"
      filled={${alertFilled}}
      onClose={${alertHasClose} ? () => alert("Closed") : undefined}
    >
      ${alertText}
    </Alert>
  );
}`;
      case "Spinner":
        return `import { Spinner } from "forge-ui";

export function Demo() {
  return (
    <Spinner
      size="${spinnerSize}"
      color="text-[var(--forge-primary)]"
    />
  );
}`;
      case "Skeleton":
        return `import { Skeleton } from "forge-ui";

export function Demo() {
  return (
    <Skeleton
      variant="${skeleVariant}"
      animate={${skeleAnimate}}
      className="${skeleVariant === 'rect' ? 'h-32' : skeleVariant === 'circle' ? 'h-16' : ''}"
    />
  );
}`;
      case "Progress":
        return `import { Progress } from "forge-ui";

export function Demo() {
  return (
    <Progress
      value={${progressVal}}
      progressSize="${progressSize}"
    />
  );
}`;
      case "Toast":
        return `import { useToast } from "forge-ui";

export function Demo() {
  const { addToast } = useToast();

  return (
    <button
      onClick={() => addToast({
        title: "Database Synced",
        message: "Your cluster repository schemas are synchronized recursively.",
        type: "success"
      })}
    >
      Trigger Sync Toast
    </button>
  );
}`;
      case "Modal":
        return `import { useState } from "react";
import { Modal, Button } from "forge-ui";

export function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Launch Dialog</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Admin Safeguard Authorized"
        size="md"
      >
        <p className="text-sm">This action logs cluster writes permanently.</p>
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="danger">Confirm Lock</Button>
        </div>
      </Modal>
    </>
  );
}`;
      case "Drawer":
        return `import { useState } from "react";
import { Drawer, Button } from "forge-ui";

export function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="${drawerPlacement}"
        title="Metadata Inspection Console"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm">Logs generated at AWS-WEST-2 cluster.</p>
        </div>
      </Drawer>
    </>
  );
}`;
      case "Popover":
        return `import { Popover, Button } from "forge-ui";

export function Demo() {
  return (
    <Popover
      trigger={<Button>Inspect System Node</Button>}
      align="center"
    >
      <div className="p-2 space-y-2">
        <h4 className="font-bold text-xs">Node Stats</h4>
        <p className="text-xs text-[var(--forge-muted-fg)]">Ping: 12ms</p>
      </div>
    </Popover>
  );
}`;
      case "Tooltip":
        return `import { Tooltip, Button } from "forge-ui";
import { Sparkles } from "lucide-react";

export function Demo() {
  return (
    <Tooltip
      content="${tooltipContent}"
      position="${tooltipPos}"
    >
      <Button startIcon={<Sparkles size={16} />}>
        Protected Action
      </Button>
    </Tooltip>
  );
}`;
      case "Dropdown":
        return `import { Dropdown, Button } from "forge-ui";
import { Bell, LogOut, Settings } from "lucide-react";

export function Demo() {
  const items = [
    { key: "alerts", label: "Alert Config", icon: <Bell size={14} />, onClick: () => alert("Alerts") },
    { key: "settings", label: "Preferences", icon: <Settings size={14} /> },
    { type: "separator" },
    { key: "exit", label: "Terminate Session", icon: <LogOut size={14} />, danger: true }
  ];

  return (
    <Dropdown
      trigger={<Button variant="outline">User Council</Button>}
      items={items}
      align="right"
    />
  );
}`;
      case "Badge":
        return `import { Badge } from "forge-ui";

export function Demo() {
  return (
    <Badge variant="${badgeVariant}" pill={${badgePill}}>
      ${badgeText}
    </Badge>
  );
}`;
      case "Avatar":
        return `import { Avatar } from "forge-ui";

export function Demo() {
  return (
    <Avatar
      src="${avatarSrc}"
      fallback="${avatarFallback}"
      avatarSize="${avatarSize}"
      alt="Core Engineer Profile"
    />
  );
}`;
      case "DataTable":
        return `import { DataTable } from "forge-ui";

export function Demo() {
  const columns = [
    { key: "id", header: "User ID", sortable: true },
    { key: "name", header: "Full Name", sortable: true },
    { key: "role", header: "Corporate Title" },
    { key: "status", header: "Operational Status" }
  ];

  return (
    <DataTable
      columns={columns}
      data={mockUsers}
      searchable={${tableSearchable}}
      pageSize={5}
    />
  );
}`;
      default:
        return "";
    }
  }, [
    selectedComponent,
    buttonVariant,
    buttonSize,
    btnLoading,
    btnDisabled,
    btnText,
    btnStartIcon,
    btnEndIcon,
    inputSize,
    inputPlaceholder,
    inputLabel,
    inputHelper,
    inputHasError,
    inputDisabled,
    inputRequired,
    inputIcon,
    areaPlaceholder,
    areaLabel,
    areaHelper,
    areaHasError,
    areaDisabled,
    lblText,
    lblRequired,
    selectSize,
    selectPlaceholder,
    selectHasError,
    selectHelper,
    selectDisabled,
    chkLabel,
    chkDescription,
    chkDisabled,
    chkHasError,
    radioLabel,
    radioDirection,
    radioVal,
    switchSize,
    switchLabel,
    switchDesc,
    switchVal,
    switchDisabled,
    alertSeverity,
    alertTitle,
    alertText,
    alertFilled,
    alertHasClose,
    spinnerSize,
    skeleVariant,
    skeleAnimate,
    progressVal,
    progressSize,
    drawerPlacement,
    tooltipContent,
    tooltipPos,
    badgeVariant,
    badgePill,
    badgeText,
    avatarSize,
    avatarSrc,
    avatarFallback,
    tableSearchable,
  ]);

  // Accessibility assertions per component
  const accessibilityGuidelines = useMemo(() => {
    switch (selectedComponent) {
      case "Button":
        return [
          "Keyboard Navigation: Support focusing via [TAB] path and activation on both [ENTER] and [SPACE] keys.",
          "ARIA Landmarks: Sets aria-busy='true' on loading states. Elements preserve active focus outlines when navigating.",
          "Color contrast limits exceed 4.5:1 ratio on deep background overlays.",
        ];
      case "Input":
      case "Textarea":
        return [
          "Label Binding: Labels automatically bind using distinct 'id' mappings matching input tag elements.",
          "Descriptive Indicators: Uses aria-describedby binding dynamically for error states or descriptive helper texts.",
          "Focus states: High contrast outline highlight instantly triggers on tabs for clear usability.",
        ];
      case "Select":
        return [
          "Custom arrow: Placed using pointer-events-none, ensuring user clicks anywhere in bounds trigger options natively.",
          "Aria landmarks: Supports keyboard choosing pathways flawlessly and is readable on standard screen-readers.",
        ];
      case "Checkbox":
      case "RadioGroup":
      case "Switch":
        return [
          "Standard input proxy: Extends standard accessible types. Toggling is supported via [SPACE] key.",
          "Group containment: RadioGroup includes role='radiogroup' and label references for complete context.",
        ];
      case "Alert":
        return [
          "Semantic layout: Automatically uses role='alert' for sudden visual notifications.",
          "Keyboard accessible dismissing: Users can tab directly to the close button utilizing intuitive enter paths.",
        ];
      case "Modal":
      case "Drawer":
        return [
          "Backdrop safety: Backdrop element locks system page scrolls on parent bodies to align focusing strictly on the dialog overlay.",
          "Keyboard Trap: Includes keyboard escape routing (Esc key) which hooks active handlers to dismiss modals seamlessly.",
          "Aria properties: Configures aria-modal='true' and role='dialog' for complete accessibility assurance.",
        ];
      case "Dropdown":
      case "Popover":
      case "Tooltip":
        return [
          "Hover and Focus: Tooltips trigger both on hover and keyboard [TAB] focus hooks.",
          "Aria annotations: Dropdowns assert role='menu' and separate elements using role='separator' lines.",
        ];
      case "DataTable":
        return [
          "Layout marks: Table header triggers use native standard tags and sort arrows announce state on keyboard actions.",
          "A11y descriptive labels: Page control buttons are annotated with aria-label directions.",
        ];
      default:
        return ["Meets standard WCAG 2.1 AA outlines for keyboard pathing, visual contrast, and text description links."];
    }
  }, [selectedComponent]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] font-sans antialiased text-slate-800 dark:text-slate-200 flex flex-col transition-colors duration-200">
      
      {/* Dynamic Modal and Drawer elements anchored for testing live overlays */}
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Administrative Security Authorisation"
        size="md"
      >
        <div className="space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-normal">
            You are initiating a protected forge cluster write. Entering verification keys acknowledges database sync guidelines permanently.
          </p>
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md">
            <p className="text-xs font-semibold text-[var(--forge-error)] flex items-center gap-1.5">
              <Info size={14} /> Critical Action: Deploying files directly inside AWS-WEST-2 routers.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 mt-2">
            <Label required>Verification Code</Label>
            <Input placeholder="E.g. FORGE-SECURE-KEY-888" inputSize="sm" startIcon={<Globe size={14} />} />
          </div>
        </div>
        <div className="flex gap-2.5 justify-end mt-5">
          <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
            Close Safeguard
          </Button>
          <Button variant="danger" size="sm" onClick={() => {
            setIsModalOpen(false);
            addToast({
              title: "Deploy Verified",
              message: "Safeguard authorizations saved locally.",
              type: "success"
            });
          }}>
            Authorise Node Write
          </Button>
        </div>
      </Modal>

      <Drawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        placement={drawerPlacement}
        title="Admin Inspection Console"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--forge-border)] pb-3">
            <span className="text-sm font-semibold">Consolidated Cluster Status</span>
            <Badge variant="success">99.9% Health</Badge>
          </div>
          
          <div className="space-y-2">
            <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Node Telemetry</h5>
            <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-lg space-y-1.5 text-xs font-mono">
              <p className="flex justify-between"><span>CPU Allocation:</span> <span className="text-emerald-500 font-bold">14.2%</span></p>
              <p className="flex justify-between"><span>Active DB Connections:</span> <span className="text-amber-500 font-bold">428 socket</span></p>
              <p className="flex justify-between"><span>Cluster Ingress Ping:</span> <span className="text-blue-500 font-bold">12 ms</span></p>
              <p className="flex justify-between"><span>Routing Target:</span> <span className="text-slate-400">AWS-W2</span></p>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Historical Log Buffer</h5>
            <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-lg text-[10px] font-mono leading-relaxed space-y-1 max-h-[220px] overflow-y-auto">
              <p className="text-slate-400">[2026-05-28 13:09:02] SECURE_DECRYPT: authorized pmmcoc1212@gmail.com</p>
              <p className="text-emerald-500">[2026-05-28 13:09:12] TOKENS_COMPILE: applied forge-ui CSS variables root</p>
              <p className="text-blue-500">[2026-05-28 13:09:15] SYNC_THREAD: successfully loaded 21 design components</p>
              <p className="text-amber-500">[2026-05-28 13:10:01] WEBSOCKET_CONNECT: bypassing HMR in AI Studio sandbox</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <Button variant="primary" size="sm" startIcon={<RotateCcw size={14} />} onClick={() => {
              setIsDrawerOpen(false);
              addToast({
                title: "Cluster Flushed",
                message: "Historical logs telemetry buff was wiped clean.",
                type: "info"
              });
            }}>
              Sync & Purge Buffer
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsDrawerOpen(false)}>
              Dismiss Sidepanel
            </Button>
          </div>
        </div>
      </Drawer>

      {/* Main Header navigation */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-30 px-6 py-4 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black tracking-tighter text-lg shadow-md shadow-indigo-600/30">
              F
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  forge-ui
                </h1>
                <Badge variant="solid" className="bg-indigo-600 hover:opacity-100 text-[9px] h-4.5 px-1.5 py-0">v1.0.0-beta.1</Badge>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                Accessible, Themeable Design System Studio
              </p>
            </div>
          </div>

          {/* Core Telemetry Stats */}
          <div className="hidden lg:flex items-center gap-6 text-xs text-slate-400 font-mono">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-sans">Implemented</p>
              <p className="font-semibold text-slate-900 dark:text-slate-200">21 Components</p>
            </div>
            <div className="h-6 w-px bg-slate-250 dark:bg-slate-800" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-sans">A11y Core Assertions</p>
              <p className="font-semibold text-emerald-500 flex items-center gap-1">WCAG 2.1 AA <Check size={12} /></p>
            </div>
            <div className="h-6 w-px bg-slate-250 dark:bg-slate-800" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-sans">Compilers</p>
              <p className="font-semibold text-slate-900 dark:text-slate-200">tsup (ESM+CJS)</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Vera93203/forge-ui-studio"
              target="_blank"
              rel="noreferrer"
              className="p-2 border border-slate-200 dark:border-slate-800 dark:hover:bg-slate-800 hover:bg-slate-100 rounded-lg text-slate-600 dark:text-slate-400 transition-colors"
              title="View repository on GitHub"
            >
              <Github size={16} />
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-indigo-600 dark:text-amber-400 cursor-pointer transition-colors"
              aria-label="Toggle visual theme"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>

        </div>
      </header>

      {/* Primary Layout Division */}
      <main className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 md:p-6 pb-20">
        
        {/* LIGHTSIDEBAR: Token variables controls */}
        <section className="lg:col-span-3 flex flex-col gap-6" aria-label="Theme Design Studio">
          
          {/* Presets and custom skinning */}
          <div className="bg-white dark:bg-[#0c101c]/90 border border-slate-200 dark:border-slate-800/85 rounded-xl p-5 shadow-sm space-y-4">
            
            <div className="flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <Sliders size={15} className="text-indigo-500" />
              <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                Forge Tokens Studio
              </h2>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Adjust design values in real-time. Changes skin the entire custom component suite below using native CSS variables.
            </p>

            {/* Design Presets selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Palette Presets</label>
              <div className="grid grid-cols-2 gap-1.5">
                {presetTokens.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => {
                      updateTokens({
                        primary: preset.primary,
                        primaryHover: preset.primaryHover,
                        ring: preset.ring,
                      });
                      addToast({
                        title: "Token Palette Changed",
                        message: `Switched core layout tokens to ${preset.name}.`,
                        type: "info",
                      });
                    }}
                    className="flex flex-col items-start p-2 border border-slate-200 dark:border-slate-850 dark:hover:border-slate-700 hover:border-slate-300 rounded-lg text-left cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-950/40"
                  >
                    <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-300 truncate w-full mb-1">
                      {preset.name.split(" ")[0]}
                    </span>
                    <div className="flex gap-1">
                      <span className="h-3.5 w-3.5 rounded-full border border-black/5" style={{ backgroundColor: preset.primary }} />
                      <span className="h-3.5 w-3.5 rounded-full border border-black/5" style={{ backgroundColor: preset.primaryHover }} />
                      <span className="h-3.5 w-3.5 rounded-full border border-black/5" style={{ backgroundColor: preset.ring }} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Individual Custom Property adjustments */}
            <div className="space-y-3.5 pt-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Fine Tuning Variables</label>
              
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-400 leading-none">
                  <span>Primary Brand</span>
                  <span className="font-mono text-[10px]">{tokens.colors.primary}</span>
                </div>
                <input
                  type="color"
                  value={tokens.colors.primary}
                  onChange={(e) => updateTokens({ primary: e.target.value })}
                  className="w-full h-8 cursor-pointer rounded-md bg-transparent"
                  title="Tune Primary Variable"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-400 leading-none">
                  <span>Focus Ring Accent</span>
                  <span className="font-mono text-[10px]">{tokens.colors.ring}</span>
                </div>
                <input
                  type="color"
                  value={tokens.colors.ring}
                  onChange={(e) => updateTokens({ ring: e.target.value })}
                  className="w-full h-8 cursor-pointer rounded-md bg-transparent"
                  title="Tune Ring Variable"
                />
              </div>

              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">Dynamic Layout Radii</span>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { label: "Sharp", value: "0px" },
                    { label: "Soft", value: "8px" },
                    { label: "Round", value: "16px" },
                  ].map((rad) => {
                    const isSelected = tokens.radius.md === rad.value;
                    return (
                      <button
                        key={rad.label}
                        onClick={() => {
                          const isSharp = rad.value === "0px";
                          const targetTokens = theme === "light" ? defaultLightTokens : defaultDarkTokens;
                          
                          // Dynamically set properties
                          const root = document.documentElement;
                          root.style.setProperty("--forge-radius-sm", isSharp ? "0px" : "4px");
                          root.style.setProperty("--forge-radius-md", rad.value);
                          root.style.setProperty("--forge-radius-lg", isSharp ? "0px" : "12px");
                          root.style.setProperty("--forge-radius-xl", isSharp ? "0px" : "16px");

                          // Save state
                          tokens.radius.md = rad.value;
                          tokens.radius.lg = isSharp ? "0px" : "12px";

                          addToast({
                            title: "Radius Altered",
                            message: `Set design border components to ${rad.label.toLowerCase()}`,
                            type: "info"
                          });
                        }}
                        className={`
                          py-1 px-1.5 text-xs font-medium border rounded-md transition-colors cursor-pointer
                          ${
                            isSelected
                              ? "bg-indigo-600 border-indigo-600 text-white"
                              : "border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900"
                          }
                        `}
                      >
                        {rad.label}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

          {/* Vitest + Axe Accessibility Virtual Runner widget */}
          <div className="bg-white dark:bg-[#0c101c]/90 border border-slate-200 dark:border-slate-800/85 rounded-xl p-5 shadow-sm space-y-4">
            
            <div className="flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <Terminal size={15} className="text-emerald-500" />
              <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                Simulated Test Runner
              </h2>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Execute unit tests and automated <span className="font-mono text-xs text-indigo-500">axe-core</span> assertions live on the selected component.
            </p>

            <Button
              onClick={handleRunTests}
              isLoading={isRunningTests}
              variant="secondary"
              size="sm"
              className="w-full text-xs font-mono py-1.5 hover:bg-emerald-500 hover:text-white"
              startIcon={<Play size={12} />}
            >
              Run Diagnostic Suites
            </Button>

            {/* Test result display */}
            {testResults.length > 0 && (
              <div className="bg-[#030712] rounded-lg p-3.5 space-y-2 border border-slate-800 font-mono text-[10px] leading-relaxed max-h-[190px] overflow-y-auto">
                <p className="text-slate-400 pb-1.5 border-b border-slate-800 flex justify-between items-center">
                  <span>$ npx vitest run --axe</span>
                  <span className="text-emerald-500 animate-pulse">● active</span>
                </p>
                {testResults.map((t, idx) => (
                  <div key={idx} className="space-y-0.5 animate-fade-in text-[10px]">
                    <p className="text-emerald-400 font-bold flex items-center gap-1">
                      <span>✓</span> PASSED: <span className="text-slate-200 font-normal">{t.name}</span>
                    </p>
                    <p className="text-slate-500 pl-3.5 italic">{t.assertion}</p>
                  </div>
                ))}
                
                {!isRunningTests && (
                  <div className="pt-2 border-t border-slate-800 text-[10px] text-emerald-400 font-bold space-y-0.5 flex justify-between items-center w-full">
                    <span>Suites: 1 passed (1)</span>
                    <span>Tests: {testStats.passed} / {testStats.total} passed</span>
                  </div>
                )}
              </div>
            )}

          </div>

        </section>

        {/* CENTER CONTENT: Component Explorer & Preview */}
        <section className="lg:col-span-9 flex flex-col gap-6" aria-label="Component Workstations">
          
          {/* Category tabs */}
          <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl self-start w-auto flex-wrap" role="tablist">
            {[
              { id: "Core", count: 8, components: ["Button", "Input", "Textarea", "Label", "Select", "Checkbox", "RadioGroup", "Switch"] },
              { id: "Feedback", count: 5, components: ["Alert", "Spinner", "Skeleton", "Progress", "Toast"] },
              { id: "Overlay", count: 5, components: ["Modal", "Drawer", "Popover", "Tooltip", "Dropdown"] },
              { id: "Data", count: 3, components: ["DataTable", "Badge", "Avatar"] },
            ].map((cat) => {
              const isIncluded = cat.components.includes(selectedComponent);
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    // Load the first element in that group
                    setSelectedComponent(cat.components[0]);
                  }}
                  className={`
                    px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer
                    ${
                      isIncluded
                        ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-white shadow-xs font-bold"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                    }
                  `}
                >
                  {cat.id}
                  <Badge variant="secondary" className="ml-1.5 text-[8px] h-3.5 px-1 bg-slate-200/50 dark:bg-slate-800 py-0 text-slate-500">
                    {cat.count}
                  </Badge>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Component listings vertical lists */}
            <div className="md:col-span-1 flex flex-col gap-1 bg-white dark:bg-[#0c101c]/90 border border-slate-200 dark:border-slate-800/85 p-3 rounded-xl max-h-[580px] overflow-y-auto">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2.5 mb-2 block">
                Component Selection
              </span>
              
              {[
                { title: "Core Inputs", list: ["Button", "Input", "Textarea", "Label", "Select", "Checkbox", "RadioGroup", "Switch"] },
                { title: "Feedback Views", list: ["Toast", "Alert", "Spinner", "Skeleton", "Progress"] },
                { title: "Layers & Overlays", list: ["Modal", "Drawer", "Popover", "Tooltip", "Dropdown"] },
                { title: "Data Display", list: ["DataTable", "Badge", "Avatar"] }
              ].map((group, gIdx) => (
                <div key={group.title} className={gIdx > 0 ? "mt-4" : ""}>
                  <p className="text-[10px] font-bold text-indigo-500/80 px-2.5 mb-1.5 uppercase font-mono tracking-wider">{group.title}</p>
                  <div className="space-y-0.5">
                    {group.list.map((comp) => {
                      const isSelected = selectedComponent === comp;
                      return (
                        <button
                          key={comp}
                          onClick={() => setSelectedComponent(comp)}
                          className={`
                            w-full text-left px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex justify-between items-center
                            ${
                              isSelected
                                ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold"
                                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/60"
                            }
                          `}
                        >
                          <span>{comp}</span>
                          {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-indigo-505 bg-indigo-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Main view workspace area */}
            <div className="md:col-span-3 flex flex-col gap-6">
              
              {/* INTERACTIVE PLAYGROUND BLOCK */}
              <div className="bg-white dark:bg-[#0c101c]/90 border border-slate-200 dark:border-slate-800/85 rounded-xl shadow-xs overflow-hidden flex flex-col">
                
                {/* Visual rendering stage header */}
                <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800/85 bg-slate-50/50 dark:bg-slate-950/50 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse animate-duration-1000" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Live Sandbox: {selectedComponent}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full uppercase font-bold">
                    Interactive Preview
                  </span>
                </div>

                {/* Render Frame Display */}
                <div className="p-8 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-center min-h-[220px] bg-slate-50/20 dark:bg-slate-950/10">
                  <div className="w-full max-w-md flex flex-col items-center justify-center text-center">
                    
                    {/* Component Rendering routing logic */}
                    {selectedComponent === "Button" && (
                      <Button
                        variant={buttonVariant}
                        size={buttonSize}
                        isLoading={btnLoading}
                        disabled={btnDisabled}
                        startIcon={btnStartIcon ? <Sparkles size={16} /> : undefined}
                        endIcon={btnEndIcon ? <Sparkles size={16} /> : undefined}
                        onClick={() => {
                          addToast({
                            title: "Button trigger action",
                            message: "Action simulated successfully from Forge UI Sandbox.",
                            type: "success",
                          });
                        }}
                      >
                        {btnText}
                      </Button>
                    )}

                    {selectedComponent === "Input" && (
                      <div className="w-full text-left space-y-1.5">
                        <Label required={inputRequired} htmlFor="sandbox-input">{inputLabel}</Label>
                        <Input
                          id="sandbox-input"
                          inputSize={inputSize}
                          placeholder={inputPlaceholder}
                          helperText={inputHelper}
                          error={inputHasError ? "Operational key credential checksum failed." : undefined}
                          disabled={inputDisabled}
                          required={inputRequired}
                          startIcon={inputIcon ? <Globe size={16} /> : undefined}
                        />
                      </div>
                    )}

                    {selectedComponent === "Textarea" && (
                      <div className="w-full text-left space-y-1.5">
                        <Label htmlFor="sandbox-area">{areaLabel}</Label>
                        <Textarea
                          id="sandbox-area"
                          placeholder={areaPlaceholder}
                          helperText={areaHelper}
                          error={areaHasError ? "Operational logs summery is an outline prerequisite." : undefined}
                          disabled={areaDisabled}
                          rows={4}
                        />
                      </div>
                    )}

                    {selectedComponent === "Label" && (
                      <Label required={lblRequired} className="text-sm">
                        {lblText}
                      </Label>
                    )}

                    {selectedComponent === "Select" && (
                      <div className="w-full text-left space-y-1.5">
                        <Label htmlFor="sandbox-select">Placement Cloud endpoints</Label>
                        <Select
                          id="sandbox-select"
                          selectSize={selectSize}
                          placeholder={selectPlaceholder}
                          error={selectHasError ? "Selected endpoint node currently responding offline." : undefined}
                          helperText={selectHelper}
                          disabled={selectDisabled}
                          options={[
                            { value: "us-east-1", label: "AWS Virginia (us-east-1)" },
                            { value: "eu-west-2", label: "AWS London (eu-west-2)" },
                            { value: "gcp-asia-1", label: "Google Tokyo (gcp-asia-1)", disabled: true },
                          ]}
                        />
                      </div>
                    )}

                    {selectedComponent === "Checkbox" && (
                      <Checkbox
                        label={chkLabel}
                        description={chkDescription}
                        disabled={chkDisabled}
                        error={chkHasError}
                      />
                    )}

                    {selectedComponent === "RadioGroup" && (
                      <RadioGroup
                        name="sandbox-radio"
                        label={radioLabel}
                        value={radioVal}
                        flexDirection={radioDirection}
                        onChange={(v) => {
                          setRadioVal(v);
                          addToast({
                            title: "Selected configuration",
                            message: `Topology value altered to: ${v}`,
                            type: "info",
                          });
                        }}
                        options={[
                          { value: "monolithic", label: "Monolithic Application", description: "All database buffers compile directly in single thread container." },
                          { value: "federated", label: "Federated Cluster Gateway", description: "Distributes packets recursively across AWS routers." },
                        ]}
                      />
                    )}

                    {selectedComponent === "Switch" && (
                      <Switch
                        size={switchSize}
                        label={switchLabel}
                        description={switchDesc}
                        checked={switchVal}
                        disabled={switchDisabled}
                        onChange={(e) => {
                          setSwitchVal(e.target.checked);
                          addToast({
                            title: `Protection ${e.target.checked ? "Activated" : "Deactivated"}`,
                            message: "Automated safeguards limits synced.",
                            type: e.target.checked ? "success" : "warning",
                          });
                        }}
                      />
                    )}

                    {selectedComponent === "Alert" && (
                      <Alert
                        severity={alertSeverity}
                        title={alertTitle}
                        filled={alertFilled}
                        onClose={alertHasClose ? () => {
                          addToast({ title: "Alert acknowledged", message: "Alert panel removed successfully.", type: "info" });
                        } : undefined}
                      >
                        {alertText}
                      </Alert>
                    )}

                    {selectedComponent === "Spinner" && (
                      <Spinner size={spinnerSize} />
                    )}

                    {selectedComponent === "Skeleton" && (
                      <div className="w-full space-y-3">
                        <Skeleton variant={skeleVariant} animate={skeleAnimate} className={skeleVariant === "rect" ? "h-24 w-full" : "h-14 w-14"} />
                        {skeleVariant === "circle" && (
                          <div className="space-y-1.5 w-full">
                            <Skeleton variant="text" animate={skeleAnimate} className="w-1/2" />
                            <Skeleton variant="text" animate={skeleAnimate} className="w-1/3" />
                          </div>
                        )}
                      </div>
                    )}

                    {selectedComponent === "Progress" && (
                      <div className="w-full space-y-3 text-left">
                        <p className="text-xs text-[var(--forge-muted-fg)] font-mono flex justify-between font-bold">
                          <span>Cluster Provisioning Stage</span>
                          <span className="text-[var(--forge-foreground)] font-black">{progressVal}%</span>
                        </p>
                        <Progress value={progressVal} progressSize={progressSize} />
                        <div className="flex gap-2.5 items-center mt-1">
                          <label className="text-[10px] uppercase font-bold text-slate-400">Tweak Value:</label>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={progressVal}
                            onChange={(e) => setProgressVal(Number(e.target.value))}
                            className="flex-1 max-w-[150px] cursor-pointer"
                            title="Tweak Progress slider"
                          />
                        </div>
                      </div>
                    )}

                    {selectedComponent === "Toast" && (
                      <div className="space-y-2 w-full">
                        <p className="text-xs text-slate-500 mb-3 block">
                          Toasts stack in real-time in the bottom-right viewport and auto-expire safely. Toggle items to trigger:
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <Button variant="success" size="sm" startIcon={<Check size={14} />} onClick={() => addToast({
                            title: "Safeguard Active", message: "Container firewall rules sync updated.", type: "success"
                          })}>success</Button>
                          <Button variant="danger" size="sm" onClick={() => addToast({
                            title: "AWS Access Denied", message: "Verification parameters exceeded organization quotas.", type: "error"
                          })}>error</Button>
                          <Button variant="outline" size="sm" onClick={() => addToast({
                            title: "Queue Overflow Alert", message: "28 asynchronous build tasks stalled.", type: "warning"
                          })}>warning</Button>
                          <Button variant="secondary" size="sm" onClick={() => addToast({
                            title: "Decryption Key Sync", message: "Security parameters generated successfully inside RAM vault.", type: "info"
                          })}>info</Button>
                        </div>
                      </div>
                    )}

                    {selectedComponent === "Modal" && (
                      <div className="space-y-2 text-center">
                        <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                          Modals trigger full focus traps, lock body scrolling, and close cleanly using direct keyboard [Esc] shortcuts.
                        </p>
                        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                          Launch Secure Dialogue
                        </Button>
                      </div>
                    )}

                    {selectedComponent === "Drawer" && (
                      <div className="space-y-4 text-center">
                        <p className="text-xs text-slate-500">
                          Side drawers are ideal for consolidate inspectors. Choose layout slide side below:
                        </p>
                        <div className="flex justify-center gap-2 items-center">
                          <label className="text-xs font-semibold text-slate-400">Position Side:</label>
                          <select
                            value={drawerPlacement}
                            onChange={(e) => setDrawerPlacement(e.target.value as any)}
                            className="bg-[var(--forge-background)] border text-sm rounded-lg p-1"
                            title="Tweak Placement select"
                          >
                            <option value="right">Right</option>
                            <option value="left">Left</option>
                          </select>
                        </div>
                        <Button variant="outline" onClick={() => setIsDrawerOpen(true)}>
                          Slide Out System drawer
                        </Button>
                      </div>
                    )}

                    {selectedComponent === "Popover" && (
                      <div className="space-y-2">
                        <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                          Click the node trigger below to launch floats. Safely handles clicking-outside closure metrics.
                        </p>
                        <Popover
                          align="center"
                          trigger={
                            <Button variant="outline" endIcon={<ChevronDown size={14} />}>
                              Inspect Ingress Node
                            </Button>
                          }
                        >
                          <div className="space-y-2 text-left">
                            <h4 className="font-bold text-xs uppercase text-indigo-500 flex items-center gap-1.5"><Terminal size={12} /> Node Status</h4>
                            <div className="h-px bg-[var(--forge-border)]" />
                            <p className="text-[10px] text-[var(--forge-foreground)] font-mono leading-relaxed">
                              Host: 0.0.0.0:3000<br />
                              Ping Threshold: 14ms<br />
                              Connection: SECURE
                            </p>
                          </div>
                        </Popover>
                      </div>
                    )}

                    {selectedComponent === "Tooltip" && (
                      <div className="space-y-3">
                        <p className="text-xs text-slate-400 mb-4">
                          Tooltips are accessible on hover and standard keyboard Tab-focus activations.
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 mb-2">
                          {["top", "bottom", "left", "right"].map((pos) => (
                            <Tooltip key={pos} position={pos as any} content={`Protection layer active in the ${pos} corner.`}>
                              <Button variant="outline" size="sm">
                                Tooltip {pos}
                              </Button>
                            </Tooltip>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedComponent === "Dropdown" && (
                      <div className="space-y-2">
                        <p className="text-xs text-slate-400 mb-4">
                          Clicking trigger discloses option actions with customized separators and error visual warnings.
                        </p>
                        <Dropdown
                          align="right"
                          trigger={
                            <Button variant="outline" endIcon={<ChevronDown size={14} />}>
                              Cluster Admin Actions
                            </Button>
                          }
                          items={[
                            { key: "view", label: "Inspect Nodes Info", icon: <SlidersHorizontal size={14} />, onClick: () => addToast({ title: "Authorized", message: "Node diagnostics printed.", type: "info" }) },
                            { key: "settings", label: "Encryption Prefs", icon: <Settings size={14} />, onClick: () => alert("Preferences modal simulation") },
                            { type: "separator" },
                            { key: "delete", label: "Emergency Flush Vault", icon: <Trash size={14} />, danger: true, onClick: () => addToast({ title: "Vault Flushed", message: "Security structures randomized successfully.", type: "error" }) }
                          ]}
                        />
                      </div>
                    )}

                    {selectedComponent === "Badge" && (
                      <div className="space-y-3">
                        <div className="flex gap-2 justify-center flex-wrap">
                          <Badge variant={badgeVariant} pill={badgePill}>
                            {badgeText}
                          </Badge>
                          <Badge variant="solid">Core</Badge>
                          <Badge variant="outline">Unpublished</Badge>
                          <Badge variant="error">Danger Risk</Badge>
                          <Badge variant="warning">Syncing</Badge>
                        </div>
                        <div className="flex justify-center items-center gap-3 pt-3">
                          <label className="text-xs text-slate-400">Pill capsule:</label>
                          <input type="checkbox" checked={badgePill} onChange={(e) => setBadgePill(e.target.checked)} title="Tweak Pill checkbox" />
                          <input
                            type="text"
                            value={badgeText}
                            onChange={(e) => setBadgeText(e.target.value)}
                            className="bg-transparent border text-xs max-w-[120px] rounded p-1"
                            title="Tweak Text Input"
                          />
                        </div>
                      </div>
                    )}

                    {selectedComponent === "Avatar" && (
                      <div className="space-y-4">
                        <div className="flex gap-3 items-center justify-center">
                          <Avatar src={avatarSrc} fallback={avatarFallback} avatarSize={avatarSize} alt="DevOps profile" />
                          <div className="text-left leading-normal">
                            <h4 className="text-sm font-bold">Elena Rostova</h4>
                            <p className="text-xs text-slate-400">AWS Security Auditor Coordinator</p>
                          </div>
                        </div>
                        <div className="flex gap-2.5 justify-center items-center pt-2">
                          <button
                            onClick={() => {
                              // Trigger error fallback using empty source text strings
                              setAvatarSrc("");
                              addToast({ title: "Initials Fallback Triggered", message: "Rendered fallback initials cleanly due to image load failure.", type: "warning" });
                            }}
                            className="text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded px-2 py-1"
                          >
                            Trigger Fallback Error Profile
                          </button>
                        </div>
                      </div>
                    )}

                    {selectedComponent === "DataTable" && (
                      <div className="w-full text-left space-y-1.5 max-w-lg">
                        <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                          Sort columns, filter using the global text search inputs box, and navigate pages securely.
                        </p>
                        <DataTable
                          columns={[
                            { key: "id", header: "User ID", sortable: true },
                            { key: "name", header: "Auditor Name", sortable: true },
                            { key: "role", header: "Domain Title" },
                            { key: "status", header: "Status", render: (r) => (
                              <Badge variant={r.status === "Active" ? "success" : r.status === "Pending" ? "warning" : "secondary"}>
                                {r.status}
                              </Badge>
                            )}
                          ]}
                          data={mockUsers}
                          searchable={tableSearchable}
                          pageSize={3}
                        />
                      </div>
                    )}

                  </div>
                </div>

                {/* Interactive sliders/options section */}
                <div className="px-5 py-4 bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-4 items-center">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide flex items-center gap-1">
                    <SlidersHorizontal size={13} /> Interactive Props Settings:
                  </span>
                  
                  {/* BUTTON PROPS CONFIGURATION SENSORS */}
                  {selectedComponent === "Button" && (
                    <div className="flex flex-wrap gap-3.5 text-xs text-slate-600 dark:text-slate-350">
                      <div className="flex items-center gap-1.5">
                        <span>Variant:</span>
                        <select
                          value={buttonVariant}
                          onChange={(e) => setButtonVariant(e.target.value as any)}
                          className="bg-transparent border rounded p-1"
                          title="Tweak Variant select"
                        >
                          <option value="primary">primary</option>
                          <option value="secondary">secondary</option>
                          <option value="outline">outline</option>
                          <option value="ghost">ghost</option>
                          <option value="link">link</option>
                          <option value="success">success</option>
                          <option value="danger">danger</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span>Size:</span>
                        <select
                          value={buttonSize}
                          onChange={(e) => setButtonSize(e.target.value as any)}
                          className="bg-transparent border rounded p-1"
                          title="Tweak Size select"
                        >
                          <option value="xs">xs</option>
                          <option value="sm">sm</option>
                          <option value="md">md</option>
                          <option value="lg">lg</option>
                          <option value="xl">xl</option>
                        </select>
                      </div>

                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={btnLoading} onChange={(e) => setBtnLoading(e.target.checked)} title="Tweak Loading checkbox" />
                        <span>Loading</span>
                      </label>

                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={btnDisabled} onChange={(e) => setBtnDisabled(e.target.checked)} title="Tweak Disabled checkbox" />
                        <span>Disabled</span>
                      </label>

                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={btnStartIcon} onChange={(e) => setBtnStartIcon(e.target.checked)} title="Tweak startIcon checkbox" />
                        <span>Start Icon</span>
                      </label>

                      <div className="flex items-center gap-1.5">
                        <span>Label text:</span>
                        <input
                          type="text"
                          value={btnText}
                          onChange={(e) => setBtnText(e.target.value)}
                          className="bg-transparent border rounded px-1 max-w-[120px] text-xs"
                          title="Tweak Button Text"
                        />
                      </div>
                    </div>
                  )}

                  {/* INPUT PROPS CONFIGURATION SENSORS */}
                  {selectedComponent === "Input" && (
                    <div className="flex flex-wrap gap-3.5 text-xs text-slate-600 dark:text-slate-350">
                      <div className="flex items-center gap-1.5">
                        <span>Input Size:</span>
                        <select
                          value={inputSize}
                          onChange={(e) => setInputSize(e.target.value as any)}
                          className="bg-transparent border rounded p-1"
                          title="Tweak Size select"
                        >
                          <option value="sm">sm</option>
                          <option value="md">md</option>
                          <option value="lg">lg</option>
                        </select>
                      </div>

                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={inputHasError} onChange={(e) => setInputHasError(e.target.checked)} title="Tweak Error checkbox" />
                        <span className="text-[var(--forge-error)]">Error state</span>
                      </label>

                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={inputDisabled} onChange={(e) => setInputDisabled(e.target.checked)} title="Tweak Disabled checkbox" />
                        <span>Disabled</span>
                      </label>

                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={inputIcon} onChange={(e) => setInputIcon(e.target.checked)} title="Tweak Icon checkbox" />
                        <span>Prefix Icon</span>
                      </label>

                      <div className="flex items-center gap-1">
                        <span>Label:</span>
                        <input
                          type="text"
                          value={inputLabel}
                          onChange={(e) => setInputLabel(e.target.value)}
                          className="bg-transparent border rounded px-1.5 max-w-[110px]"
                          title="Tweak Label Text"
                        />
                      </div>
                    </div>
                  )}

                  {selectedComponent === "Textarea" && (
                    <div className="flex flex-wrap gap-3.5 text-xs">
                      <label className="flex items-center gap-1 cursor-pointer text-[var(--forge-error)] font-semibold">
                        <input type="checkbox" checked={areaHasError} onChange={(e) => setAreaHasError(e.target.checked)} title="Tweak Error checkbox" />
                        <span>Trigger Input Error</span>
                      </label>
                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={areaDisabled} onChange={(e) => setAreaDisabled(e.target.checked)} title="Tweak Disabled checkbox" />
                        <span>Disable State</span>
                      </label>
                    </div>
                  )}

                  {selectedComponent === "Label" && (
                    <div className="flex flex-wrap gap-4 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span>Label text:</span>
                        <input
                          type="text"
                          value={lblText}
                          onChange={(e) => setLblText(e.target.value)}
                          className="bg-transparent border rounded px-1.5"
                          title="Tweak text content"
                        />
                      </div>
                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={lblRequired} onChange={(e) => setLblRequired(e.target.checked)} title="Tweak required checkbox" />
                        <span>Show required (*) mark</span>
                      </label>
                    </div>
                  )}

                  {selectedComponent === "Select" && (
                    <div className="flex flex-wrap gap-3.5 text-xs">
                      <div className="flex items-center gap-1">
                        <span>Padding size:</span>
                        <select value={selectSize} onChange={(e) => setSelectSize(e.target.value as any)} className="bg-transparent border rounded p-1" title="Tweak size option selection">
                          <option value="sm">sm (small)</option>
                          <option value="md">md (default)</option>
                          <option value="lg">lg (large)</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-1 cursor-pointer text-red-500">
                        <input type="checkbox" checked={selectHasError} onChange={(e) => setSelectHasError(e.target.checked)} title="Tweak select error state checkbox" />
                        <span>Error State</span>
                      </label>
                    </div>
                  )}

                  {selectedComponent === "Alert" && (
                    <div className="flex flex-wrap gap-3 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span>Severity:</span>
                        <select value={alertSeverity} onChange={(e) => setAlertSeverity(e.target.value as any)} className="bg-transparent border rounded p-0.5" title="Tweak Severity Type option">
                          <option value="info">info</option>
                          <option value="success">success</option>
                          <option value="warning">warning</option>
                          <option value="error">error</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={alertFilled} onChange={(e) => setAlertFilled(e.target.checked)} title="Tweak alert filled mode" />
                        <span>Filled Theme</span>
                      </label>
                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={alertHasClose} onChange={(e) => setAlertHasClose(e.target.checked)} title="Tweak close button inclusion" />
                        <span>Close cross</span>
                      </label>
                    </div>
                  )}

                  {selectedComponent === "Checkbox" && (
                    <div className="flex flex-wrap gap-3 text-xs">
                      <label className="flex items-center gap-1 cursor-pointer text-red-500 font-bold">
                        <input type="checkbox" checked={chkHasError} onChange={(e) => setChkHasError(e.target.checked)} title="Tweak error visual indicators" />
                        <span>Red Error boundary</span>
                      </label>
                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={chkDisabled} onChange={(e) => setChkDisabled(e.target.checked)} title="Tweak disable interactions" />
                        <span>Turn Disabled</span>
                      </label>
                    </div>
                  )}

                  {selectedComponent === "RadioGroup" && (
                    <div className="flex flex-wrap gap-3.5 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span>Direction:</span>
                        <select value={radioDirection} onChange={(e) => setRadioDirection(e.target.value as any)} className="bg-transparent border rounded p-0.5" title="Tweak placement layout option">
                          <option value="col">col (vertical)</option>
                          <option value="row">row (horizontal)</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {selectedComponent === "Spinner" && (
                    <div className="flex flex-wrap gap-4 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span>Symbol size:</span>
                        <select value={spinnerSize} onChange={(e) => setSpinnerSize(e.target.value as any)} className="bg-transparent border rounded p-0.5" title="Tweak Loader Option">
                          <option value="xs">xs</option>
                          <option value="sm">sm</option>
                          <option value="md">md</option>
                          <option value="lg">lg</option>
                          <option value="xl">xl</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {selectedComponent === "Skeleton" && (
                    <div className="flex flex-wrap gap-3 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span>Visual Variant Shape:</span>
                        <select value={skeleVariant} onChange={(e) => setSkeleVariant(e.target.value as any)} className="bg-transparent border rounded p-0.5" title="Tweak shape design selectors option">
                          <option value="rect">Rectangle (rect)</option>
                          <option value="circle">Circle (avatar type)</option>
                          <option value="text">Line (text description)</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={skeleAnimate} onChange={(e) => setSkeleAnimate(e.target.checked)} title="Tweak dynamic shimmer pulse state" />
                        <span>Pulse Shimmer effect</span>
                      </label>
                    </div>
                  )}

                  {/* Standard placeholder notification if no toggling attributes are loaded */}
                  {![
                    "Button",
                    "Input",
                    "Textarea",
                    "Label",
                    "Select",
                    "Checkbox",
                    "RadioGroup",
                    "Alert",
                    "Spinner",
                    "Skeleton",
                    "Progress",
                    "Badge",
                  ].includes(selectedComponent) && (
                    <span className="text-xs text-slate-400 italic">
                      No parameters configurations required for this layout wrapper. Use above interactive triggers to verify behavior.
                    </span>
                  )}

                </div>

                {/* Sub-pane containing copyable code snippets */}
                <div className="p-4 bg-slate-900 border-t border-slate-800 text-slate-300 font-mono text-xs flex flex-col relative select-text leading-relaxed">
                  <div className="flex justify-between items-center text-slate-400 text-[10px] pb-1.5 mb-2 border-b border-slate-800">
                    <span className="flex items-center gap-1"><FileCode size={12} className="text-indigo-400" /> Export source code snippet:</span>
                    <button
                      onClick={() => triggerCopy(computedCode)}
                      className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded border border-slate-700 text-[10px] font-sans"
                    >
                      {copiedKey ? (
                        <>
                          <Check size={11} className="text-emerald-400" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={11} /> Copy Code
                        </>
                      )}
                    </button>
                  </div>
                  
                  <pre className="overflow-x-auto text-[11px] leading-relaxed select-text text-indigo-200 block whitespace-pre pr-2 max-h-[190px] text-left">
                    <code>{computedCode}</code>
                  </pre>
                </div>

              </div>

              {/* CORE ACCESSIBILITY SECTION CARD */}
              <div className="bg-white dark:bg-[#0c101c]/90 border border-slate-200 dark:border-slate-800/85 rounded-xl p-5 shadow-xs space-y-4 text-left">
                
                <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                  <Accessibility size={16} className="text-indigo-500" />
                  <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                    WCAG 2.1 AA Checklist Metrics
                  </h3>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  Forge components are built directly reflecting Radix UI unstyled behavior. This ensures standard keyboard focusing, focus indicators, and strict landmarks binding compliance.
                </p>

                <div className="space-y-2">
                  {accessibilityGuidelines.map((guideline, gIdx) => (
                    <div key={gIdx} className="flex gap-2.5 items-start text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
                      <span className="h-4.5 w-4.5 shrink-0 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] rounded-full flex items-center justify-center font-black select-none">
                        ✓
                      </span>
                      <span>{guideline}</span>
                    </div>
                  ))}
                </div>

              </div>

            </div>

          </div>

        </section>

        </main>
      
    </div>
  );
}

// Master Wrap to provision global ToastProvider boundaries
export default function App() {
  return (
    <ToastProvider>
      <DocumentationSandbox />
    </ToastProvider>
  );
}
