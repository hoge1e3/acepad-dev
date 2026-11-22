#!run

export async function main(){
  //list all css variavles
  const names = new Set();

  const collect = (style) => {
    for (let i = 0; i < style.length; i++) {
      const name = style[i];
      if (name.startsWith("--")) names.add(name);
    }
  };

  const walkRules = (rules) => {
    for (const rule of rules) {
      if (rule.style) collect(rule.style);
      // nested rules: @media, @supports, @layer, CSS nesting, etc.
      if (rule.cssRules) walkRules(rule.cssRules);
    }
  };

  // Stylesheets (cross-origin sheets throw on cssRules access, so skip them)
  for (const sheet of document.styleSheets) {
    try {
      walkRules(sheet.cssRules);
    } catch (e) {
      console.warn("Skipped stylesheet:", sheet.href, e.message);
    }
  }

  // Inline styles
  for (const el of document.querySelectorAll("[style]")) {
    collect(el.style);
  }

  // Resolve values as seen on :root
  const computed = getComputedStyle(document.body);//documentElement);
  const vars = {};
  for (const name of [...names].sort()) {
    vars[name] = computed.getPropertyValue(name).trim();
  }

  console.table(vars);
  return vars;
}