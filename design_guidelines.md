# RNL Salon Booking App - Design Guidelines

## Design Approach

**Reference-Based Approach** drawing from modern booking apps with beauty industry aesthetics:
- **Primary References**: Fresha (salon booking flow), Airbnb (clean service cards), Uber (selection process)
- **Key Principles**: Visual clarity, trust-building through imagery, seamless booking flow, mobile-first interaction patterns

## Typography

**Font Stack**: 
- Primary: Plus Jakarta Sans (modern, friendly, professional)
- Headings: 600-700 weight
- Body: 400-500 weight
- Buttons/Labels: 500-600 weight

**Scale**:
- Page Titles: text-2xl to text-3xl
- Section Headers: text-xl
- Card Titles: text-lg
- Body Text: text-base
- Captions/Labels: text-sm
- Buttons: text-base with font-medium

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16 (e.g., p-4, gap-6, mb-8)

**Mobile Container**: 
- Screen padding: px-4 or px-6
- Max content width: Full width with consistent padding
- Card spacing: gap-4 between items
- Section spacing: py-8 to py-12 between major sections

**Grid Patterns**:
- Service category grid: 2 columns on mobile for main services
- Style selection: Single column cards for detailed view with large images
- Summary items: Single column list with generous spacing

## Component Library

### Authentication Flow
**Welcome Screen**:
- Large app logo/branding at top (h-24 to h-32)
- Two prominent action cards with icons
- Generous spacing between elements (space-y-8)

**Phone Verification**:
- Large input field with country code selector
- OTP input: 6 individual boxes with gap-2 or gap-3
- Clear status indicators for verification

**Name & Location**:
- Full-width input fields with rounded corners (rounded-xl)
- Location permission card with icon and explanation

### Home Page
**Service Categories**:
- Grid layout: grid-cols-2 with gap-4
- Each card contains:
  - Icon or illustration (h-16 to h-20)
  - Service name (text-lg font-semibold)
  - Brief description (text-sm)
  - Subtle shadow (shadow-md)
  - Rounded corners (rounded-2xl)
  - Padding: p-6

### Service Selection Pages
**Top Navigation Bar**:
- Fixed position with backdrop blur
- Service name centered
- Skip button (top-right, text link style)
- Back arrow (top-left)
- Height: h-16

**Style Cards**:
- Large image preview (aspect-square or aspect-[4/3])
- Style name and description overlay or below
- Selection indicator (checkmark or border highlight)
- Spacing: space-y-4 between cards
- Card padding: p-4
- Rounded corners: rounded-xl

**Bottom Action Bar**:
- Fixed at bottom with safe-area padding
- Continue button: full-width with rounded-full
- Shows selection count
- Shadow for elevation

### Order Summary
**Selected Services List**:
- Card per service with small thumbnail
- Service name, style name, price aligned
- Remove/edit option per item
- Dividers between items

**Price Breakdown**:
- Subtotal, taxes, total clearly labeled
- Larger text for total (text-2xl font-bold)
- Contained in rounded card with subtle background

### Payment Interface
**Payment Options**:
- Card-based selection (similar to service cards)
- Icons for payment methods
- Secure badge/trust indicators
- Stripe-powered badge

### Confirmation Page
**Success State**:
- Large checkmark icon animation area
- Booking details card with all information
- QR code: centered, w-48 to w-64
- Download/share options for QR code
- Booking ID prominently displayed

## Navigation & Interactions

**Button Styles**:
- Primary CTA: Rounded-full, px-8, py-4, shadow-lg
- Secondary: Outlined with rounded-full
- Text buttons for Skip: Underline on active state

**Cards**:
- All interactive cards: rounded-xl to rounded-2xl
- Shadow: shadow-md for elevation
- Active state: Scale slightly (transform scale-[0.98])
- Padding: p-4 to p-6 depending on content

**Transitions**:
- Page transitions: Slide animations
- Card selections: Subtle scale and shadow changes
- Loading states: Skeleton screens for service images

## Images

**Required Images**:
1. **Service Icons**: Modern, outlined style icons for each of the 5 services (Haircut, Beard, Hair & Beard Color, Massage, Face Wash)
2. **Style Gallery Images**: High-quality photos for each hairstyle, beard style, color options, massage types, and face wash treatments - at least 4-6 options per category
3. **Success/Confirmation**: Checkmark animation or illustration
4. **Empty States**: Illustrations for "no services selected" states

**Placement**:
- Service category cards: Top portion, 40% of card height
- Style selection cards: Full-width images, aspect-[4/3]
- Confirmation QR code: Generated dynamically, centered
- User avatar placeholder: Top of profile/account areas

**Treatment**: 
- Rounded corners matching card style (rounded-xl)
- Subtle shadow on images
- Overlay gradients on hero images if text overlaps

## Accessibility

- Minimum touch target: 44x44px for all interactive elements
- High contrast text on all backgrounds
- Clear focus states with 2px outline
- Semantic HTML with proper ARIA labels
- Screen reader-friendly navigation flow
- Form inputs with visible labels and error states