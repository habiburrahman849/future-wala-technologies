# Future Wala Technologies — December 16 UI preview

A separate design prototype by **Habib ur Rahman**, exploring a more interactive presentation of Future Wala Technologies' e-commerce, software development and AI automation services.

This is a public-safe source snapshot of the December 16, 2026 UI prototype, not the complete Next.js agency website. The earlier working landing page remains on `main`. The full client portal, real orders, authentication, payments, administration and 19-service catalogue are not included here.

## Try the preview

- Switch the home-page hero between online selling, software and automation.
- Browse six example service cards, with search and category filters.
- Explore Basic, Standard and Premium package scope comparisons.
- Draft an enquiry locally; nothing is submitted and no payment is collected.
- Open the "Free Tools for You" coming-soon screen.

Example commercial amounts have deliberately been removed. Pricing displays **Quote required**; example scopes, turnaround and revisions are illustrative only. Invalid service/tier URLs now return safely to a generic enquiry or the home page.

## Build locally

```bash
git clone -b ui-preview-2026-12-16 https://github.com/habiburrahman849/future-wala-technologies.git
cd future-wala-technologies/previews/2026-12-16
npm ci
node build.cjs
```

Open the generated `FutureWala.html` in your browser. The build uses React, Motion, GSAP/ScrollTrigger, esbuild and Plus Jakarta Sans. The two design illustrations are included as source assets; dependency source is installed from npm, rather than redistributing the compiled vendor bundle here.

## Verification

The source was rebuilt successfully with Node.js 24.24.0 and npm 11.21.3. The generated JavaScript passed a syntax check and route-guard checks passed. The updated browser interactions have not been exercised on a running browser in this environment.

**Developed by Habib ur Rahman** · Future Wala Technologies

This is a source preview, not a deployed website. Third-party license notices are retained. No project-wide open-source license is implied.
