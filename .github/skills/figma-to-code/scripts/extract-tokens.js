/**
 * Extract design tokens from Figma file via MCP and output as CSS custom properties.
 *
 * Usage: This script is referenced by the figma-to-code skill.
 * The agent should adapt the logic based on the actual Figma MCP response format.
 *
 * Input: Figma design token data (from MCP server response)
 * Output: CSS custom properties block
 */

/**
 * Normalize a Figma token path to a CSS custom property name.
 * e.g., "Primary/500" → "--color-primary-500"
 *       "Spacing/md"  → "--spacing-md"
 */
function tokenPathToCSSVar(path, category) {
  const normalized = path
    .toLowerCase()
    .replace(/\//g, "-")
    .replace(/\s+/g, "-");
  return `--${category}-${normalized}`;
}

/**
 * Convert a Figma color object { r, g, b, a } (0-1 range) to CSS.
 */
function figmaColorToCSS(color) {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);

  if (color.a !== undefined && color.a < 1) {
    return `rgba(${r}, ${g}, ${b}, ${color.a.toFixed(2)})`;
  }

  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

/**
 * Generate a CSS custom properties block from extracted tokens.
 *
 * @param {Object} tokens - { colors: [...], spacing: [...], typography: [...] }
 * @returns {string} CSS :root block
 */
function generateCSSTokens(tokens) {
  const lines = [":root {"];

  if (tokens.colors) {
    lines.push("  /* Colors */");
    for (const token of tokens.colors) {
      const varName = tokenPathToCSSVar(token.path, "color");
      const value = figmaColorToCSS(token.value);
      lines.push(`  ${varName}: ${value};`);
    }
    lines.push("");
  }

  if (tokens.spacing) {
    lines.push("  /* Spacing */");
    for (const token of tokens.spacing) {
      const varName = tokenPathToCSSVar(token.path, "spacing");
      lines.push(`  ${varName}: ${Math.round(token.value)}px;`);
    }
    lines.push("");
  }

  if (tokens.typography) {
    lines.push("  /* Typography */");
    for (const token of tokens.typography) {
      const prefix = tokenPathToCSSVar(token.path, "font");
      lines.push(`  ${prefix}-size: ${Math.round(token.value.fontSize)}px;`);
      lines.push(`  ${prefix}-weight: ${token.value.fontWeight};`);
      lines.push(`  ${prefix}-line-height: ${token.value.lineHeight};`);
    }
    lines.push("");
  }

  if (tokens.radius) {
    lines.push("  /* Border Radius */");
    for (const token of tokens.radius) {
      const varName = tokenPathToCSSVar(token.path, "radius");
      lines.push(`  ${varName}: ${Math.round(token.value)}px;`);
    }
    lines.push("");
  }

  if (tokens.shadows) {
    lines.push("  /* Shadows */");
    for (const token of tokens.shadows) {
      const varName = tokenPathToCSSVar(token.path, "shadow");
      lines.push(`  ${varName}: ${token.value};`);
    }
  }

  lines.push("}");
  return lines.join("\n");
}

module.exports = { tokenPathToCSSVar, figmaColorToCSS, generateCSSTokens };
