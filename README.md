# Lab 9.1 - Component Creation & Props

## Overview
This lab demonstrates creating reusable React components with TypeScript for an internal component library. The lab focuses on:

- Creating components with proper prop typing
- Handling optional props and children
- Component composition
- TypeScript best practices for safety and clarity

The components included are:

1. **AlertBox** – Displays alerts of different types with optional children and a close button.  
2. **UserProfileCard** – Displays user information with optional email, role, and edit button.  
3. **ProductDisplay** – Displays product information with optional description, stock status, and add-to-cart functionality.

---

## Project Setup

1. Install dependencies:

```bash
npm install

Start the development server:

npm run dev

Open your browser at http://localhost:5173/
 to view the components.

Components
1. AlertBox

Props:

type (required): 'success' | 'error' | 'warning' | 'info'

message (required): string

onClose?: optional function called when the close button is clicked

children?: optional additional content

Example Usage:

<AlertBox type="success" message="Profile updated!" onClose={() => alert('Closed')}>
  You can continue using the app.
</AlertBox>
2. UserProfileCard

Props:

user (required): User object with id, name, email, role, and optional avatarUrl

showEmail?: boolean

showRole?: boolean

onEdit?: optional callback function receiving userId

children?: optional content below the main info

Example Usage:

<UserProfileCard user={user} showEmail showRole onEdit={(id) => alert(`Edit ${id}`)}>
  Last login: 2 hours ago
</UserProfileCard>
3. ProductDisplay

Props:

product (required): Product object with id, name, price, description, optional imageUrl, and inStock

showDescription?: boolean

showStockStatus?: boolean

onAddToCart?: optional callback receiving productId

children?: optional content

Example Usage:

<ProductDisplay
  product={product}
  showDescription
  showStockStatus
  onAddToCart={(id) => alert(`Added product ${id}`)}
>
  Free shipping available
</ProductDisplay>
Notes

All components use TypeScript interfaces for type safety.

Optional props and children are handled correctly.

Components are composed together in App.tsx to demonstrate usage.

Inline styles are used to make the components readable without Tailwind CSS.

The project can be run locally with npm run dev in any modern browser.


REFLECTIONS:

I handled optional props by giving them default values when appropriate (like showEmail = false or showDescription = false) and checking for the presence of children before rendering. This keeps components flexible and prevents errors when props aren’t provided.

When designing the component interfaces, I separated required versus optional props to make the components reusable. I used TypeScript interfaces to enforce type safety and clearly document what each component expects. Optional callbacks (onEdit, onAddToCart) and optional content (children) were included to allow flexible composition.

Type safety was ensured by defining all props with TypeScript interfaces or types. Components use import type for type-only imports, optional props are typed with ?, and default values are provided when necessary.

Challenges in component composition included handling optional props and children without errors, passing interactive callbacks correctly (like Edit, Add to Cart, Close alert), and arranging components in a layout that works for multiple components at once