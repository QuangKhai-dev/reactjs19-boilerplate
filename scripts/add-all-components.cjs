#!/usr/bin/env node

/**
 * Script to add all shadcn components at once
 * Usage: node scripts/add-all-components.js
 */

const { execSync } = require("child_process");

// List of all available shadcn components
const components = [
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "avatar",
  "badge",
  "breadcrumb",
  "button",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "collapsible",
  "command",
  "context-menu",
  "dialog",
  "drawer",
  "dropdown-menu",
  "form",
  "hover-card",
  "input",
  "input-otp",
  "label",
  "menubar",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "skeleton",
  "slider",
  "sonner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toast",
  "toggle",
  "toggle-group",
  "tooltip",
];

console.log(`🚀 Installing ${components.length} shadcn components...`);
console.log("This may take a few minutes...\n");

let successCount = 0;
let failedComponents = [];

for (const component of components) {
  try {
    console.log(`📦 Installing ${component}...`);
    execSync(`node scripts/add-component.cjs ${component}`, {
      stdio: "inherit",
      cwd: process.cwd(),
    });
    successCount++;
    console.log(`✅ ${component} installed successfully\n`);
  } catch (error) {
    console.error(`❌ Failed to install ${component}\n`);
    failedComponents.push(component);
  }
}

console.log("\n" + "=".repeat(50));
console.log(`✨ Installation complete!`);
console.log(`✅ Successfully installed: ${successCount}/${components.length}`);

if (failedComponents.length > 0) {
  console.log(`❌ Failed components: ${failedComponents.join(", ")}`);
}

console.log("=".repeat(50));
