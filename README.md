# Viz64

Viz64 is a barebones project for visualizing how text is converted to Base64.

Enter text and follow the encoding process step by step. Press **Visualize** to
convert the text to UTF-8 bytes, displayed as 8-bit binary octets separated by
spaces.

- Convert text to binary
- Remove spaces
- Divide the binary into 6-bit groups
- Add padding to incomplete groups
- Convert groups to decimal values
- Map decimal values to Base64 characters
- Add the final Base64 padding

## Getting Started

```bash
npm install
npm run dev
```

## Deployment

The GitHub Actions workflow deploys the site to GitHub Pages whenever changes
are pushed to `master`. In the repository settings, set **Pages → Build and
deployment → Source** to **GitHub Actions**.
