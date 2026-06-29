# UI Components

This directory contains reusable UI components for the Shanvi Hospitality website.

## Button Component

The `Button` component is a versatile, accessible button with multiple variants, sizes, and states, designed to match the Shanvi Hospitality brand guidelines.

### Features

- **Three variants**: Primary, Outline, Ghost
- **Three sizes**: Small (sm), Medium (md), Large (lg)
- **Disabled state support**
- **Brand color integration** using Tailwind config colors
- **Framer Motion animations** for interactive feedback
- **Accessibility compliant** with minimum 44x44px touch targets
- **Montserrat Bold font** for CTA consistency
- **TypeScript support** with full type safety

### Usage

```tsx
import { Button } from '@/components/ui/Button';

// Primary button (default)
<Button>Contact on WhatsApp</Button>

// Outline variant
<Button variant="outline">Learn More</Button>

// Ghost variant
<Button variant="ghost">View Details</Button>

// Different sizes
<Button size="sm">Small Button</Button>
<Button size="md">Medium Button</Button>
<Button size="lg">Large Button</Button>

// Disabled state
<Button disabled>Disabled Button</Button>

// With custom className
<Button className="custom-class">Custom Styled</Button>

// With click handler
<Button onClick={() => console.log('Clicked!')}>
  Click Me
</Button>
```

### Props

| Prop       | Type                              | Default     | Description                                      |
| ---------- | --------------------------------- | ----------- | ------------------------------------------------ |
| variant    | 'primary' \| 'outline' \| 'ghost' | 'primary'   | Button style variant                             |
| size       | 'sm' \| 'md' \| 'lg'              | 'md'        | Button size                                      |
| disabled   | boolean                           | false       | Disables the button                              |
| className  | string                            | ''          | Additional CSS classes                           |
| children   | React.ReactNode                   | (required)  | Button content                                   |
| ...props   | HTMLMotionProps\<'button'\>       | -           | All standard button props and Framer Motion props |

### Variants

#### Primary
- Background: Deep Saffron (#FF6B35)
- Text: White
- Hover: Slightly darker background
- Use for: Primary CTAs, main actions

#### Outline
- Border: 2px Deep Saffron (#FF6B35)
- Text: Deep Saffron
- Hover: Filled with Deep Saffron background, white text
- Use for: Secondary actions, alternative CTAs

#### Ghost
- Background: Transparent
- Text: Royal Navy (#1B2A4A)
- Hover: Light Royal Navy background (10% opacity)
- Use for: Subtle actions, tertiary options

### Sizes

#### Small (sm)
- Padding: 16px horizontal, 8px vertical
- Font size: 14px
- Min height: 44px (accessibility compliant)
- Min width: 44px

#### Medium (md)
- Padding: 24px horizontal, 12px vertical
- Font size: 16px
- Min height: 48px

#### Large (lg)
- Padding: 32px horizontal, 16px vertical
- Font size: 18px
- Min height: 56px

### Animations

The Button component includes Framer Motion animations:
- **Hover**: Scales to 102%
- **Tap**: Scales to 98%
- Disabled buttons have no animations

### Accessibility

- Minimum touch target size of 44x44px on all sizes
- Visible focus ring for keyboard navigation
- Proper disabled state with cursor and opacity changes
- Semantic HTML button element
- Works with all standard button attributes (type, form, etc.)

### Requirements Fulfilled

This component satisfies:
- **Requirement 11.1**: Uses Deep Saffron (#FF6B35) as primary brand color
- **Requirement 11.2**: Uses Royal Navy (#1B2A4A) for text and ghost variant
- **Requirement 11.8**: Uses Montserrat Bold font via font-montserrat class
- **Requirement 9.2**: Minimum 44x44px touch target size for mobile

### Testing

The Button component includes comprehensive unit tests covering:
- All variants (primary, outline, ghost)
- All sizes (sm, md, lg)
- Disabled state
- Custom className support
- Click handlers
- Touch target sizes
- Font family

Run tests with:
```bash
npm test Button.test.tsx
```

### Examples

See `Button.example.tsx` for a visual showcase of all button configurations and use cases.

## Card Component

The `Card` component is a flexible container component with header, body, and footer slots, designed following the Shanvi Hospitality design system.

### Features

- **Three variants**: Default, Elevated, Outline
- **Slot-based composition**: Header, Body, Footer
- **Consistent styling** with 8px border radius (requirement 11.10)
- **Consistent shadow styles** using Tailwind utilities (requirement 11.11)
- **Consistent spacing** using Tailwind spacing scale (requirement 11.9)
- **Brand color integration** for outline variant
- **TypeScript support** with full type safety
- **Flexible composition** - use any combination of slots

### Usage

```tsx
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card';

// Full card with all slots
<Card>
  <CardHeader>
    <h3>Card Title</h3>
  </CardHeader>
  <CardBody>
    <p>Card content goes here.</p>
  </CardBody>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Elevated card with shadow
<Card variant="elevated">
  <CardHeader>Featured Package</CardHeader>
  <CardBody>Package details...</CardBody>
  <CardFooter>
    <span>INR 30,000</span>
    <Button>Book Now</Button>
  </CardFooter>
</Card>

// Outline card
<Card variant="outline">
  <CardHeader>Special Offer</CardHeader>
  <CardBody>Offer details...</CardBody>
</Card>

// Partial composition (body and footer only)
<Card variant="elevated">
  <CardBody>
    <h3>Title</h3>
    <p>Content without dedicated header</p>
  </CardBody>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Custom styling
<Card variant="elevated" className="border-l-4 border-l-emerald-green">
  <CardBody>Custom styled card</CardBody>
</Card>
```

### Props

#### Card Props

| Prop       | Type                                  | Default     | Description                   |
| ---------- | ------------------------------------- | ----------- | ----------------------------- |
| variant    | 'default' \| 'elevated' \| 'outline'  | 'default'   | Card style variant            |
| className  | string                                | ''          | Additional CSS classes        |
| children   | React.ReactNode                       | (required)  | Card content (slots)          |

#### CardHeader Props

| Prop       | Type              | Default     | Description                   |
| ---------- | ----------------- | ----------- | ----------------------------- |
| className  | string            | ''          | Additional CSS classes        |
| children   | React.ReactNode   | (required)  | Header content                |

#### CardBody Props

| Prop       | Type              | Default     | Description                   |
| ---------- | ----------------- | ----------- | ----------------------------- |
| className  | string            | ''          | Additional CSS classes        |
| children   | React.ReactNode   | (required)  | Body content                  |

#### CardFooter Props

| Prop       | Type              | Default     | Description                   |
| ---------- | ----------------- | ----------- | ----------------------------- |
| className  | string            | ''          | Additional CSS classes        |
| children   | React.ReactNode   | (required)  | Footer content                |

### Variants

#### Default
- Background: White
- Border: 1px gray border
- Use for: Standard content containers

#### Elevated
- Background: White
- Shadow: Medium shadow with hover effect
- Hover: Larger shadow with smooth transition
- Use for: Interactive cards, package cards, destination cards

#### Outline
- Background: Transparent
- Border: 2px Deep Saffron (#FF6B35)
- Use for: Highlighted content, special offers, important information

### Slots

#### CardHeader
- Padding: 24px horizontal, 16px vertical
- Border: Bottom border (gray)
- Use for: Card titles, headings

#### CardBody
- Padding: 24px horizontal, 16px vertical
- No borders
- Use for: Main content, descriptions, lists, images

#### CardFooter
- Padding: 24px horizontal, 16px vertical
- Border: Top border (gray)
- Use for: Actions, pricing, metadata

### Styling

The Card component follows the design system requirements:
- **Border radius**: 8px (rounded-md) as per requirement 11.10
- **Spacing**: Consistent px-6 py-4 throughout as per requirement 11.9
- **Shadows**: Uses Tailwind shadow utilities (shadow-md, shadow-lg) as per requirement 11.11
- **Colors**: Uses brand colors (Deep Saffron for outline variant)

### Common Use Cases

#### Package Card
```tsx
<Card variant="elevated">
  <CardBody>
    <img src="..." alt="Package" className="rounded mb-4" />
    <h3 className="text-lg font-bold">Uttarakhand Adventure</h3>
    <p className="text-sm text-gray-600">6 Days / 5 Nights</p>
  </CardBody>
  <CardFooter className="flex justify-between items-center">
    <span className="text-deep-saffron font-bold">INR 30,000</span>
    <Button size="sm">Book Now</Button>
  </CardFooter>
</Card>
```

#### Destination Card
```tsx
<Card variant="elevated">
  <CardBody>
    <div className="h-48 bg-gray-200 rounded mb-4">
      {/* Destination image */}
    </div>
    <h3 className="text-xl font-bold text-royal-navy">Rajasthan</h3>
    <ul className="mt-2 space-y-1">
      <li>Heritage Sites</li>
      <li>Desert Safari</li>
      <li>Royal Palaces</li>
    </ul>
  </CardBody>
</Card>
```

#### Service Card
```tsx
<Card variant="default">
  <CardHeader>
    <div className="flex items-center space-x-2">
      <MapPin className="text-deep-saffron" />
      <h3 className="font-bold">Customized Tours</h3>
    </div>
  </CardHeader>
  <CardBody>
    <p>We create personalized itineraries based on your preferences...</p>
  </CardBody>
</Card>
```

### Requirements Fulfilled

This component satisfies:
- **Requirement 11.9**: Implements consistent spacing using Tailwind CSS spacing scale
- **Requirement 11.10**: Uses consistent border radius (8px for cards)
- **Requirement 11.11**: Implements consistent shadow styles using Tailwind CSS shadow utilities

### Testing

The Card component includes comprehensive unit tests covering:
- All variants (default, elevated, outline)
- All slots (header, body, footer)
- Border radius styling (requirement 11.10)
- Consistent spacing (requirement 11.9)
- Shadow styles (requirement 11.11)
- Custom className support
- Full and partial composition patterns

Run tests with:
```bash
npm test Card.test.tsx
```

### Examples

See `Card.example.tsx` for a visual showcase of all card configurations and use cases.
