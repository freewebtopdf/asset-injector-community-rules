# Asset Injector Community Rules

Community-contributed URL pattern rules for the [Asset Injector](https://github.com/freewebtopdf/asset-injector) microservice.

## Contributing

### Quick: Add a Single Rule

1. Fork this repository
2. Create a rule file in `singles/rules/` (see format below)
3. Submit a PR

That's it! The index is auto-generated when your PR is merged.

### Rule File Format

Create `singles/rules/{descriptive-name}.rule.yaml`:

```yaml
id: "example-com-cookie-banner"
type: wildcard                    # exact | wildcard | regex
pattern: "https://example.com/*"
description: "Hide cookie banner on example.com"
author: "your-github-username"
tags:
  - cookies
  - privacy
css: |
  .cookie-banner { display: none !important; }
js: |
  document.querySelector('.cookie-popup')?.remove();
```

### Naming Convention

- Use lowercase with hyphens: `site-name-what-it-does.rule.yaml`
- Examples:
  - `medium-paywall.rule.yaml`
  - `github-copilot-banner.rule.yaml`
  - `youtube-cookie-consent.rule.yaml`

## Structure

```
├── index.json                 # Pack index (curated packs)
├── packs/                     # Versioned, curated packs
│   └── {pack-name}/
│       └── {pack-name}-{version}.zip
├── singles/
│   ├── index.json             # Auto-generated from rules/
│   └── rules/                 # Individual contributed rules
│       └── *.rule.yaml
└── scripts/
    └── generate-singles-index.js
```

## Using Community Rules

In your Asset Injector instance:

```bash
# Enable singles sync
SINGLES_SYNC_ENABLED=true
SINGLES_SYNC_INTERVAL=5m

# Or install a curated pack
curl -X POST http://localhost:8080/v1/packs/install \
  -H "Content-Type: application/json" \
  -d '{"source": "cookie-banners@1.0.0"}'
```

## License

MIT - All contributions are licensed under MIT.
