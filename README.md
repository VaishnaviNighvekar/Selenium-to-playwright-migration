# Selenium to Playwright Migration Skill

Converts **C# Selenium MSTest** test classes into **Playwright TypeScript** `.spec.ts` files following the iFirm automation framework conventions.

---

## What This Skill Does

- Reads a C# `.cs` file at a path you provide
- Identifies the iFirm module (DMS, APM, CRM, FE, Portal) from the file path
- Maps Selenium API calls → Playwright equivalents
- Maps C# iFirm page object calls → Playwright `iFirmApp` factory methods
- Outputs a complete, ready-to-run `.spec.ts` file with correct imports, fixtures, structure, and cleanup

---

## How to Use

### Step 1 — Attach SKILL.md
In **Copilot Chat**, click the paperclip (📎) icon and attach:
```
.github/skills/selenium-to-playwright-migration/SKILL.md
```

### Step 2 — Send Your Prompt
Type one of the following prompts (see `input/` folder for full examples):

**Convert a single test by TC number:**
```
Convert the C# Selenium test at this path:
C:\ProjectSource\iFirmAutomation\iFirm.Automation.Test\DMS_Test_Suites\DMSGrid\DeleteAndRestoreTestSuite.cs
Convert only the test method with RunTestCaseNumber 40653
```

**Convert a single test by method name:**
```
Convert the C# Selenium test at this path:
C:\ProjectSource\iFirmAutomation\iFirm.Automation.Test\DMS_Test_Suites\DMSGrid\DeleteAndRestoreTestSuite.cs
Convert only the method: RenameFolderAndValidateGrid
```

**Convert all tests in a file:**
```
Convert all test methods in this C# Selenium file:
C:\ProjectSource\iFirmAutomation\iFirm.Automation.Test\DMS_Test_Suites\Tags\TagsJobsTestSuite.cs
```

### Step 3 — Review and Place the Output
- Copy the generated `.spec.ts` content
- Place it in the correct path: `src/areas/[Module]/[Feature]/tests/[name].spec.ts`
- Review all lines marked `// ⚠️ ASSUMED` — these need manual verification against the actual page objects

### Step 4 — Run the Test
```powershell
npx playwright test <spec-file-name>.spec.ts --project=DMS
```

---

## Folder Structure

```
selenium-to-playwright-migration/
│
├── SKILL.md                          ← The skill instruction file — attach this in Copilot Chat
├── README.md                         ← This file
│
├── input/                            ← Ready-to-use prompt examples
│   ├── example-single-test.txt
│   ├── example-convert-by-method-name.txt
│   └── example-convert-all-tests.txt
│
├── output/                           ← Expected conversion outputs for each input example
│   ├── output-single-test.ts
│   ├── output-convert-by-method-name.ts
│   └── output-convert-all-tests.ts
│
└── test-cases/                       ← Test cases to validate SKILL.md quality and accuracy
    ├── tc-01-happy-path-single-tc.txt
    ├── tc-02-module-detection-dms-rules.txt
    ├── tc-03-convert-by-method-name.txt
    ├── tc-04-page-object-mapping.txt
    └── tc-05-edge-cases.txt
```

---

## Folder Details

### `input/` — Prompt Examples
Contains copy-paste prompt templates to use when invoking the skill.

| File | Purpose |
|------|---------|
| `example-single-test.txt` | How to convert one test by TC number. Includes 2 real DMS examples. |
| `example-convert-by-method-name.txt` | How to convert by method name, or multiple methods at once. |
| `example-convert-all-tests.txt` | How to convert an entire `.cs` file. Includes skip and append-to-file syntax. |

> All paths and TC numbers in the input files are **verified against real source files** on disk.

---

### `output/` — Expected Outputs
Contains the expected Playwright TypeScript output for each corresponding input example. Use these as a **reference** to verify the skill is producing correct results.

| File | Corresponds To | TCs Covered |
|------|---------------|-------------|
| `output-single-test.ts` | `example-single-test.txt` | TC 40653, TC 6158 |
| `output-convert-by-method-name.ts` | `example-convert-by-method-name.txt` | TC 6107, TC 40653 |
| `output-convert-all-tests.ts` | `example-convert-all-tests.txt` | TC 6158, 6107, 6100 (Tags) + TC 42181, 6220 (ClientDocuments) |

Each output file ends with a **Migration Summary Table** showing TC numbers, assumption count, and run command.

> Lines marked `// ⚠️ ASSUMED` indicate PO methods not present in SKILL.md 3C mapping table — these must be verified against actual page objects before running.

---

### `test-cases/` — Skill Validation Test Cases
Contains structured test cases to verify that SKILL.md produces correct, compliant output. Each file has:
- **Input prompt** — exact text to paste into Copilot Chat
- **Pass criteria** — checklist of things the output MUST contain
- **Fail conditions** — explicit list of things that must NOT appear
- **Notes** — verified source file line numbers

| File | Category | What It Tests |
|------|----------|---------------|
| `tc-01-happy-path-single-tc.txt` | Happy Path | 14-point checklist for TC 40653 — full output verification |
| `tc-02-module-detection-dms-rules.txt` | Module Detection | DMS identified from path, culture data, uploadFiles filenames-only, waitForCells placement |
| `tc-03-convert-by-method-name.txt` | Method Name Input | TC number extraction from attribute vs method name, multiple method handling |
| `tc-04-page-object-mapping.txt` | PO Mapping Accuracy | 10-item table verifying correct → wrong method name mappings |
| `tc-05-edge-cases.txt` | Edge Cases | No TestCategory, "ToBeFixed" category, append mode, invalid TC number, alternate path |

---

## Supported Modules

| C# Path Contains | Module | Fixture Import | Project Flag |
|-----------------|--------|---------------|-------------|
| `DMS_Test_Suites` | DMS | `dmsFixtures` | `--project=DMS` |
| `APM_Test_Suite` | APM | `apmFixtures` | `--project=APM` |
| `CRM_RegressionTestSuite` | CRM | `crmFixtures` | `--project=CRM` |
| `FE_Test_Suite` or `FE` | FE | `feFixtures` | `--project=FE` |
| `iFirmPortal` | Portal | `portalFixtures` | `--project=Portal` |

> **Note:** SKILL.md contains full mapping rules for **DMS only**. APM/CRM/FE/Portal conversions will produce output with more `// ⚠️ ASSUMED` markers that require manual verification.

---

## Key Rules the Skill Enforces

| Rule | Correct | Incorrect |
|------|---------|-----------|
| Fixture import | `from '../../dmsFixtures'` | `from '@playwright/test'` |
| PO access | `iFirmApp.dmsGrid()` | `new DmsGrid(page)` |
| Login | `loginPage.LoginToApp(u, p, true)` | `loginPage.login(u, p)` |
| DMS navigation | `goToDocumentsSection()` + `goToDocumentsPage()` | `clickDMSMenu()` |
| System folders | `cultureDataEn.toAssignFolder` | `"To Assign"` |
| File upload | `uploadFiles(['file.pdf'])` | `uploadFiles([path.join(...)])` |
| Timeouts | `actionWaits.json` constants | `page.waitForTimeout(3000)` |
| Test structure | `try / catch / finally` | No cleanup block |

---

## Selenium Project Location

```
C:\ProjectSource\iFirmAutomation\iFirm.Automation.Test\
```

Key DMS folders used in examples:
```
DMS_Test_Suites\DMSGrid\DeleteAndRestoreTestSuite.cs
DMS_Test_Suites\Tags\TagsJobsTestSuite.cs
DMS_Test_Suites\ClientDocuments\FilterSectionTestSuite.cs
```

---

## Playwright Output Location

Generated tests belong under:
```
src/areas/DMS/<Feature>/tests/<name>.spec.ts
```

Example:
```
src/areas/DMS/Tags/addTags/tests/addDeleteTags.spec.ts
```
