# CAATE Landing Page - Image Setup

## Required Images

The images are already properly placed in the `img` folder:

### 1. CAATELOGO.jpg
- **Location**: `img/CAATELOGO.jpg`
- **Current size**: As provided
- **Format**: JPG
- **Usage**: Company logo in the header navigation

### 2. CAATEBG.png  
- **Location**: `img/CAATEBG.png`
- **Current size**: As provided
- **Format**: PNG
- **Usage**: Hero section background image

## File Structure
```
CAATE-LANDING-PAGE/
├── index.html
├── styles.css
├── script.js
├── img/
│   ├── CAATELOGO.jpg    ← Logo image
│   └── CAATEBG.png      ← Background image
└── README.md
```

## Fallback Behavior
- If images are not found, the website will still work with:
  - A graduation cap emoji (🎓) instead of the logo
  - The original gradient background instead of the background image
  - All functionality will remain intact

## Testing
1. Open `index.html` in your web browser
2. Check that both images display correctly
3. If images don't appear, verify the file names match exactly (case-sensitive)
