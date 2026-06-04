# Accordion Component

A clean, accessible accordion built with vanilla HTML, CSS, and JavaScript. No libraries, no dependencies.

## Demo

A Netflix-style FAQ accordion with smooth open/close transitions and icon rotation.

## Features

- Smooth height transition using `grid-template-rows` (no hacks)
- Icon rotates 45deg on open (plus becomes ×)
- Only one item open at a time
- No text selection on fast clicks
- Hover states

## How It Works

### JS Logic
Toggle `active` class on the parent `.accordion_item` — not the dropdown itself. This lets CSS target both the dropdown and the icon from one class.

### CSS Transition
Uses `grid-template-rows: 0fr → 1fr` to animate height. Unlike `max-height` hacks or `display: none`, this transitions based on actual content height.

```css
.accordion_dropdown {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
  overflow: hidden;
}

.accordion_item.active .accordion_dropdown {
  grid-template-rows: 1fr;
}

.accordion_dropdown > p {
  min-height: 0; /* required — lets the row collapse to 0 */
}
```

### Why `min-height: 0` is required
By default the browser won't let an element shrink below its content height. `min-height: 0` overrides that so the grid can fully collapse the row.

## File Structure

```
accordion/
├── index.html
├── style.css
└── accordion.js
```

## Usage

Clone and open `index.html` in a browser. No build step needed.

```bash
git clone https://github.com/yourusername/accordion.git
cd accordion
open index.html
```

## What I Learned

- `grid-template-rows: 0fr → 1fr` is the correct modern CSS way to animate height
- Toggle `active` on the parent item, not the child — gives CSS full control
- `min-height: 0` on the grid child is non-negotiable for collapse to work
- `user-select: none` prevents text highlight on fast clicks
