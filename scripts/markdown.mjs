export function prepareMarkdown({ base }) {
  const prefix = base === '/' ? '' : base;
  return (tree) => {
    function visit(parent) {
      for (const [index, child] of (parent.children ?? []).entries()) {
        if (child.type !== 'element') continue;
        const properties = child.properties ??= {};
        for (const name of ['href', 'src']) {
          if (typeof properties[name] === 'string' && /^\/(?!\/)/.test(properties[name])) {
            properties[name] = prefix + properties[name];
          }
        }
        if (child.tagName === 'img') {
          properties.loading ??= 'lazy';
          properties.decoding ??= 'async';
        }
        if (child.tagName === 'table') {
          parent.children[index] = {
            type: 'element',
            tagName: 'div',
            properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'Scrollable comparison table' },
            children: [child],
          };
        }
        visit(child);
      }
    }
    visit(tree);
  };
}
