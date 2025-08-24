# Dynamic Portfolio Template

A fully dynamic portfolio template built with Next.js, TypeScript, and Tailwind CSS. This template implements conditional rendering based on data availability, making it highly customizable and flexible.

## Features

### 🎯 Dynamic Rendering

- **Conditional Component Rendering**: Components only render if their `isRequired` field is `true` and they have valid data
- **Data-Driven Content**: All content is pulled from data files, making it easy to customize
- **Flexible Structure**: Add or remove sections by simply updating the data files

### 📁 Data Structure

- **Centralized Data Management**: All content is stored in the `data/` folder
- **TypeScript Interfaces**: Proper type definitions for all data structures
- **Metadata Schema**: Comprehensive metadata file defining the project structure

### 🎨 Components

- **Hero Section**: Dynamic name, subtitle, description, and availability status
- **About Section**: Profile image, statistics, description, and testimonials
- **Testimonials Section**: Scrollable testimonials with conditional rendering
- **Skills Section**: Skills, technologies, work experience, and education
- **Projects Section**: Filterable project showcase with categories
- **FAQ Section**: Expandable FAQ items
- **Contact Section**: Advanced contact functionality with multiple methods

### 📞 Advanced Contact System

- **Conditional Form Display**: Form shows only if `showForm` is true and contact methods exist
- **Multiple Contact Methods**: Support for email, WhatsApp, and Telegram
- **Smart Contact Selection**: Popup dialog when multiple contact methods are available
- **Pre-filled Messages**: Automatic message drafting for different contact methods

## Project Structure

```
portfolio3/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── hero-section.tsx
│   ├── about-section.tsx
│   ├── testimonials-section.tsx
│   ├── skills-section.tsx
│   ├── projects-section.tsx
│   ├── faq-section.tsx
│   ├── contact-section.tsx
│   └── ui/
├── data/
│   ├── heroData.ts
│   ├── aboutData.ts
│   ├── testimonialsData.ts
│   ├── skillsData.ts
│   ├── projectsData.ts
│   ├── faqData.ts
│   └── contactData.ts
├── lib/
│   ├── types.ts
│   └── utils.ts
└── metadata.json
```

## Data Configuration

### Required Fields

Each data file must include an `isRequired` boolean field:

```typescript
export const heroData = {
  isRequired: true, // Component will only render if true
  // ... other data
};
```

### Conditional Rendering Rules

1. **Component Level**: Component renders only if `isRequired` is `true`
2. **Element Level**: Individual elements render only if their corresponding data exists
3. **Contact Form**: Shows only if `showForm` is `true` AND at least one contact method exists
4. **Contact Methods**: Multiple methods trigger a selection popup

### Data File Structure

Each data file follows a specific schema defined in `metadata.json`:

- **Hero**: Name, subtitle, description, availability, CTA, video placeholders
- **About**: Profile image, main stat, description, testimonials
- **Skills**: Skills array, technologies, work experience, education
- **Projects**: Projects array with categories, images, and links
- **Contact**: Form configuration, contact info, social links

## Getting Started

1. **Install Dependencies**:

   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Customize Data**:

   - Edit files in the `data/` folder
   - Set `isRequired` to `false` to hide sections
   - Update content to match your information

3. **Run Development Server**:

   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   # or
   pnpm build
   ```

## Customization

### Adding New Sections

1. Create a new data file in `data/`
2. Add the `isRequired` field
3. Create a corresponding component
4. Import and add to `app/page.tsx`

### Modifying Contact Methods

1. Update `contactData.ts` with your contact information
2. Set `showForm` to control form visibility
3. Add or remove contact methods as needed

### Styling

- Uses Tailwind CSS for styling
- Custom CSS variables for theming
- Responsive design out of the box

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **shadcn/ui**: Component library

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

