# Search cookbook

[Back to the guide](../README.md) · [Agent instructions](../skills/google-dorking/SKILL.md)

Choose the closest question and edit one term at a time. The queries below are starting points. A match needs a source check.

## Build a query in four steps

| Step | Query | Effect |
| --- | --- | --- |
| 1 | `"annual report"` | Keep the phrase together |
| 2 | `"annual report" site:isro.gov.in` | Focus on the official domain |
| 3 | `"annual report" site:isro.gov.in filetype:pdf` | Look for downloadable reports |
| 4 | `"annual report" site:isro.gov.in filetype:pdf -draft` | Exclude drafts |

For a 2024 publication window, add `after:2023-12-31 before:2025-01-01`. A report for 2024 may come out in 2025. If the window hides the report, remove it and look for the reporting year on the cover.

## Copy a command

Run these from the repository root. Each command prints a proposed search and URL without submitting it.

### 1. Public biography

```sh
node skills/google-dorking/scripts/query.mjs person "Jane Goodall" --site janegoodall.org
```

Match the public professional role to the institution. For a common name, request a field or affiliation before attributing a publication.

### 2. Photo credits

```sh
node skills/google-dorking/scripts/query.mjs photo "Pillars of Creation" --site nasa.gov --context Webb
```

Compare the image caption and instrument with the supplied image. A related photograph may have a different credit. Record reuse terms separately.

### 3. Public landmark

```sh
node skills/google-dorking/scripts/query.mjs place Hampi --context Karnataka
```

Check the location against an official tourism or heritage page. Avoid guessing a precise location from a vague visual similarity.

### 4. Organisation

```sh
node skills/google-dorking/scripts/query.mjs organisation Chandrayaan-3 --site isro.gov.in
```

Prefer a dedicated mission page. Confirm the mission number and distinguish launch dates from landing dates.

### 5. Research paper

```sh
node skills/google-dorking/scripts/query.mjs paper "monsoon rainfall" --context India --after 2021-12-31
```

Compare the publisher record with author names and publication dates. Label preprints and revised versions clearly.

### 6. PDF report

```sh
node skills/google-dorking/scripts/query.mjs document "annual report" --site isro.gov.in --exclude draft
```

Cite a specific page or table. Check whether the figures are calendar-year or financial-year totals.

### 7. Regional language

```sh
node skills/google-dorking/scripts/query.mjs topic "హంపి" --context "కర్ణాటక"
```

Repeat with English spellings and compare the sources. An empty result in one language does not establish that a claim is false.

### 8. Museum collection

```sh
node skills/google-dorking/scripts/query.mjs topic "The Starry Night" --site moma.org --context "472.1941"
```

Ask: *Which museum holds "The Starry Night" and what is its official catalogue (object) number?* Verify the object number (`472.1941`) directly on the museum's public collection record page rather than relying on secondary blogs or reproductions.

## Ask for a verifiable answer

> Give me the finding, publisher, direct link and relevant date. Include the PDF page or image caption if applicable. Separate confirmed details from unresolved questions. If you cannot open a source, give me the search link and explain what remains unverified.
