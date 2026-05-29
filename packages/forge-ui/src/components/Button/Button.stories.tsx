/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Button } from "./index";
import { Sparkles, ArrowRight, Play } from "lucide-react";

export default {
  title: "Core/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "outline",
        "ghost",
        "link",
        "success",
        "danger",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    isLoading: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
};

export const Default = (args: any) => <Button {...args}>Forge Button</Button>;
Default.args = {
  variant: "primary",
  size: "md",
  isLoading: false,
  disabled: false,
};

export const AllVariants = () => (
  <div className="flex flex-wrap gap-4 items-center">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="link">Link Style</Button>
    <Button variant="success">Success</Button>
    <Button variant="danger">Danger</Button>
  </div>
);

export const Sizes = () => (
  <div className="flex flex-wrap gap-4 items-end">
    <Button size="xs">Extra Small (xs)</Button>
    <Button size="sm">Small (sm)</Button>
    <Button size="md">Medium (md)</Button>
    <Button size="lg">Large (lg)</Button>
    <Button size="xl">Extra Large (xl)</Button>
  </div>
);

export const LoadingAndDisabled = () => (
  <div className="flex flex-wrap gap-4 items-center">
    <Button isLoading variant="primary">
      Loading Primary
    </Button>
    <Button isLoading variant="secondary">
      Loading Secondary
    </Button>
    <Button disabled variant="primary">
      Disabled Solid
    </Button>
    <Button disabled variant="outline">
      Disabled Outline
    </Button>
  </div>
);

export const PolymorphicUsage = () => (
  <div className="flex flex-wrap gap-4 items-center">
    <Button as="a" href="https://google.com" target="_blank" rel="noreferrer">
      Rendered as Link (a tag)
    </Button>
    <Button as="div" onClick={() => alert("Clicked div!")}>
      Rendered as Active Div
    </Button>
  </div>
);

export const WithIcons = () => (
  <div className="flex flex-wrap gap-4 items-center">
    <Button startIcon={<Sparkles size={16} />}>With Start Icon</Button>
    <Button endIcon={<ArrowRight size={16} />} variant="secondary">
      With End Icon
    </Button>
    <Button
      startIcon={<Play size={14} />}
      endIcon={<Sparkles size={14} />}
      variant="outline"
    >
      Both Icons
    </Button>
  </div>
);

export const AccessibilityFocusRing = () => (
  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
    <p className="text-sm text-slate-500 mb-2">
      Tab into the buttons to see high-contrast outline focus states that exceed WCAG 2.1 AA requirements.
    </p>
    <div className="flex gap-4">
      <Button variant="primary">Focus Me 1</Button>
      <Button variant="outline">Focus Me 2</Button>
    </div>
  </div>
);
