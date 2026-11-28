# Denna Mandela — Portfolio

A lightweight static portfolio built with semantic HTML, Tailwind CSS v4, and a small JavaScript enhancement.

## Production build

Install the development dependencies and build the production site:

```sh
npm install
npm run build
```

`npm run build` creates a clean `dist/` directory, compiles the minified shared stylesheet there, and copies the allowlisted HTML pages, case study stylesheet, JavaScript, favicon, and homepage and case-study social previews. The source tree, reports, and development files are not copied. During development, `npm run watch:css` still writes `css/app.css` for the source-tree preview.

## Local preview

After building, serve the production output directory. For example, with Python installed:

```sh
python -m http.server 8000 --directory dist
```

Then open <http://localhost:8000>. The content remains available without JavaScript; the mobile menu, theme switch, and reading indicator use the small JavaScript enhancement.

## Deploy to Vercel

1. Import this repository into Vercel, or install the Vercel CLI and run `vercel` from the project root.
2. The repository's `vercel.json` runs `npm run build` and sets the static Output Directory to `dist`.
3. Deploy. The site uses relative asset paths and does not need a server runtime. Add a custom domain in Vercel project settings if desired.

## Content maintenance

The current role is DevOps Engineer in a DEV environment on OpenShift, with Developer-level access. Keep descriptions scoped to deployment, troubleshooting, coordination, and process improvement. Do not imply infrastructure administration or production ownership. The career direction and lab section are learning goals, not professional experience.

The application landscape supported from the DevOps side includes React, Java, and Spring Boot. The DEV toolchain includes GitLab, Jenkins, GitLab CI, SonarQube, OpenShift, Nginx, Harbor, and Nexus. Describe these as environment technologies and avoid implying equal depth or application-development responsibilities.

The DevOps Toolkit is a workplace engineering initiative for the BNI DEV environment, not a personal project. Its GitLab API integration retrieves projects, pipelines, jobs, and job traces and has been tested successfully. Jenkins and Harbor are planned integrations and must remain labeled as planned until implemented. Do not publish internal source code, endpoints, project identifiers, credentials, or job trace contents.

Selected Work contains this workplace initiative and sanitized examples from previous professional roles. Do not relabel them as personal projects. Only add personal projects when an implemented project and its evidence are available.

Do not add internal application names, private domains, IP addresses, credentials, tokens, or confidential architecture to this public portfolio.
