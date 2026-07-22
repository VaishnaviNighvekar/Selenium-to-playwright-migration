---
name: selenium-to-playwright-migration
description: Convert C# Selenium MSTest test classes to Playwright TypeScript spec files for the iFirm automation framework. Use when users say 'convert selenium test', 'migrate C# test to playwright', 'convert test method', 'migrate from selenium', or provide a .cs file path and ask for playwright conversion. Does not create page objects from scratch or handle non-MSTest frameworks.
---

# C# Selenium → Playwright TypeScript Conversion Rules

> **How to use:** Upload this file in Copilot Chat, then provide the C# file path in your message.
> The AI reads the file at that path and converts it to Playwright TypeScript immediately.

---

## YOUR TASK

Read the C# Selenium test file at the path given by the user. Convert every `[TestMethod]` in it to a Playwright TypeScript `test(...)`. Output the complete, ready-to-run `.spec.ts` file. Be direct — no explanations, no questions, no placeholders.

---

## STEP 1 — READ THE C# FILE

Read the `.cs` file at the path the user provided. Extract:
- Every `[TestMethod]` — its name, `[RunTestCaseNumber]`, `[TestCategory]`, `[Owner]`
- **Test Case Number** — extract using priority order:
  1. `[RunTestCaseNumber("70977")]` attribute → `70977`
  2. Method name `TC_42181_FilterByUsername` → `42181`
  3. Method name `ClientDocuments_Filter_6220` → `6220`
- All Page Object calls (e.g., `iFirmapp.ClientDocuments.DMS.OpenFolder(...)`)
- All assertions (`Assert.IsTrue`, `Assert.AreEqual`, `Log.LogVerification`)
- All file references (`File.ReadAllText`, `Path.Combine`, `SendKeys(@"path")`)
- Setup/teardown in `[TestInitialize]` / `[TestCleanup]` or base class

---

## STEP 2 — IDENTIFY MODULE

Determine the iFirm module from the C# namespace or folder:

| C# Path/Namespace contains | Module | Playwright project flag |
|-----------------------------|--------|------------------------|
| `DMS_Test_Suite` | DMS | `--project=DMS` |
| `APM_Test_Suite` | APM | `--project=APM` |
| `CRM_RegressionTestSuite` | CRM | `--project=CRM` |
| `FE_Test_Suite` or `FE` | FE | `--project=FE` |
| `Portal_Test_Suite` or `iFirmPortal` | Portal | `--project=Portal` |

---

## STEP 3 — CONVERT USING THESE RULES

### 3A. Selenium → Playwright API Mapping

| C# Selenium | Playwright TypeScript |
|-------------|----------------------|
| `FindElement(By.Id("x"))` | `page.locator('#x')` |
| `FindElement(By.CssSelector("x"))` | `page.locator('x')` |
| `FindElement(By.XPath("x"))` | `page.locator('xpath=x')` |
| `element.Click()` | `await element.click()` |
| `element.SendKeys("text")` | `await element.fill("text")` |
| `element.Clear()` | `await element.clear()` |
| `element.Text` | `await element.textContent()` |
| `element.GetAttribute("x")` | `await element.getAttribute('x')` |
| `element.Displayed` | `await element.isVisible()` |
| `SelectElement(el).SelectByText("x")` | `await el.selectOption({ label: 'x' })` |
| `Actions(driver).MoveToElement(el)` | `await el.hover()` |
| `Actions(driver).DoubleClick(el)` | `await el.dblclick()` |
| `Actions(driver).ContextClick(el)` | `await el.click({ button: 'right' })` |
| `driver.SwitchTo().Frame(el)` | `page.frameLocator('#frame')` |
| `driver.Navigate().GoToUrl(url)` | `await page.goto(url)` |
| `WebDriverWait` / `Thread.Sleep` | Playwright auto-waits (remove explicit waits) |
| `IJavaScriptExecutor.ExecuteScript(js)` | `await page.evaluate(js)` |
| `IWebDriver driver` | `Page page` |

### 3B. Assertion Mapping

| C# Assertion | Playwright Assertion |
|-------------|---------------------|
| `Assert.IsTrue(x)` | `expect(x).toBeTruthy()` |
| `Assert.IsFalse(x)` | `expect(x).toBeFalsy()` |
| `Assert.AreEqual(expected, actual)` | `expect(actual).toBe(expected)` |
| `Assert.AreNotEqual(a, b)` | `expect(b).not.toBe(a)` |
| `Assert.IsNotNull(x)` | `expect(x).not.toBeNull()` |
| `Assert.IsNull(x)` | `expect(x).toBeNull()` |
| `StringAssert.Contains(sub, str)` | `expect(str).toContain(sub)` |
| `CollectionAssert.Contains(list, item)` | `expect(list).toContain(item)` |
| `Log.LogVerification("msg", condition)` | `expect(condition).toBeTruthy()` |

### 3C. iFirm Page Object Mapping

| C# iFirmApp Call | Playwright Equivalent |
|-----------------|----------------------|
| `iFirmapp.MenuItemsPage().GoToClients()` | `iFirmApp.menuItemsPage().goToClients()` |
| `iFirmapp.MenuItemsPage().GoToDocumentsSection()` | `iFirmApp.menuItemsPage().goToDocumentsSection()` |
| `iFirmapp.MenuItemsPage().GoToDocumentsPage()` | `iFirmApp.menuItemsPage().goToDocumentsPage()` |
| `iFirmapp.ContactsPage().SelectContact(code)` | `iFirmApp.contactsPage().selectContact(code)` |
| `iFirmapp.ContactsPage().ClickDocumentsTab()` | `iFirmApp.contactsPage().clickDocumentsTab()` |
| `iFirmapp.ClientDocuments.DMS.OpenFolder(name)` | `iFirmApp.dmsGrid().openFileOrFolder(name)` |
| `iFirmapp.ClientDocuments.DMS.UploadFiles(list)` | `iFirmApp.dmsGrid().uploadFiles(list)` |
| `iFirmapp.ClientDocuments.DMS.AddFolder(name)` | `iFirmApp.dmsGrid().addFolder(name)` |
| `iFirmapp.ClientDocuments.DMS.RenameFile(old, new)` | `iFirmApp.dmsGrid().renameFile(old, new)` |
| `iFirmapp.ClientDocuments.DMS.DeleteFile(name)` | `iFirmApp.dmsGrid().deleteFile(name)` |
| `StringEnum.GetStringValue(SystemFolders.ContactDocuments)` | `cultureDataEn.ContactDocuments` |
| `StringEnum.GetStringValue(SystemFolders.ToAssign)` | `cultureDataEn.toAssignFolder` |
| `StringEnum.GetStringValue(SystemFolders.Permanent)` | `cultureDataEn.permanentFolder` |

> For any C# Page Object call **not listed above**: convert method name to camelCase, search the Playwright codebase for the method, and mark with `// ⚠️ ASSUMED` if unverified.

### 3D. Test Structure Rules (MANDATORY)

1. **Test title:** `test('[TC-NUMBER] Human readable description', { tag: [...] }, async ({ ... }) => {})`
2. **Tags:** `['@SeleniumMigration', '@ModuleTag', '@MigratedInSprint2026.XX']`
3. **Numbered steps:** Every logical block in `test.step('Step N: Description', async () => {})`
4. **try/catch/finally:** Wrap body in `try`, set `testInfo.status = 'failed'` in `catch`, cleanup in `finally`
5. **Import from module fixtures:** `import { test, expect } from '../../dmsFixtures'` (NOT `@playwright/test`)
6. **iFirmApp factory:** Always use `iFirmApp.dmsGrid()`, `iFirmApp.menuItemsPage()` — never instantiate POs directly
7. **No hardcoded timeouts:** Use `actionWaits.json` constants via `import * as waits from '...actionWaits.json'`
8. **No inline locators in spec files:** All locators belong in Page Object classes

### 3E. DMS-Specific Rules (when module = DMS)

- **Import culture data:**
  ```typescript
  import { DMSCultureData } from '../../../resources/cultureData';
  import { loadCulture } from '../../../../../utils/i18n';
  const cultureDataEn: DMSCultureData = loadCulture('dms', envConfig.Culture.split('-')[0], envConfig.Culture.split('-')[1]);
  ```
- **No redundant `waitForCells()`** — `uploadFiles()`, `openFileOrFolder()`, `addFolder()`, `renameFile()`, `deleteFile()` handle waiting internally
- **Only add `waitForCells()`** after: filter operations, page reload, breadcrumb navigation
- **`uploadFiles()` takes FILENAMES ONLY** — not full paths (it prepends the path internally)
- **System folder names** must use culture data keys, never hardcoded English strings

### 3F. Login Pattern (beforeEach)

```typescript
test.beforeEach(async ({ loginPage }) => {
    await loginPage.Launch(envConfig.URL);
    await loginPage.LoginToApp(envConfig.IfirmUser.username, envConfig.IfirmUser.pass, true);
});
```

### 3G. Common Method Name Errors — AVOID THESE

| WRONG | CORRECT |
|-------|---------|
| `loginPage.login()` | `loginPage.LoginToApp(username, password, true)` |
| `loginPage.launchApp()` | `loginPage.Launch(url)` |
| `iFirmApp.headerMenuPage()` | `iFirmApp.menuItemsPage()` |
| `menuItemsPage.clickDMSMenu()` | `menuItemsPage.goToDocumentsSection()` + `goToDocumentsPage()` |
| `profileMenuPage.logout()` | `profileMenuPage.logoutIfirm()` |

---

## STEP 4 — OUTPUT FORMAT

For **each** `[TestMethod]` in the attached C# file, output:

### 4A. The Playwright `.spec.ts` file

```typescript
import { test, expect } from '../../[module]Fixtures';
import { envConfig } from '../../../../../../playwright.config';
// + DMS culture imports if module = DMS
// + any API helper imports for setup/cleanup

// Migrated from: [Original C# file path]
// Original method: [TestMethod] [MethodName]

test.beforeEach(async ({ loginPage }) => {
    await loginPage.Launch(envConfig.URL);
    await loginPage.LoginToApp(envConfig.IfirmUser.username, envConfig.IfirmUser.pass, true);
});

test('[TC-NUM] Description', {
    tag: ['@SeleniumMigration', '@ModuleTag', '@MigratedInSprint2026.XX']
}, async ({ iFirmApp, dmsDialogs, page }, testInfo) => {
    try {
        await test.step('Step 1: ...', async () => { /* ... */ });
        await test.step('Step 2: ...', async () => { /* ... */ });
        // ... more steps
    } catch (error) {
        testInfo.status = 'failed';
    } finally {
        await test.step('Cleanup: ...', async () => { /* ... */ });
    }
});
```

### 4B. Any new Page Object methods (if C# methods have no Playwright equivalent)

Show the method signature, locator, and implementation. Mark with `// ⚠️ ASSUMED` if locator is guessed.

### 4C. Test data JSON (if C# test uses XML/embedded test data)

Convert to `data/testData.json` in camelCase.

### 4D. Migration Summary Table

```
| Field | Value |
|-------|-------|
| Source file | [C# file name] |
| Test methods migrated | [count] |
| TC numbers | [list] |
| Module | [DMS/APM/CRM/FE/Portal] |
| Suggested spec path | src/areas/[Module]/[Feature]/tests/[name].spec.ts |
| New PO methods created | [count or "None"] |
| Assumptions made | [count] — listed with ⚠️ markers in code |
| Run command | `npx playwright test [file] --project=[MODULE]` |
```

---

## QUICK REFERENCE — What NOT to Do

| NEVER | INSTEAD |
|-------|---------|
| `import { test } from '@playwright/test'` | `import { test } from '../../dmsFixtures'` |
| `new DmsGrid(page)` in test | `iFirmApp.dmsGrid()` |
| `await page.waitForTimeout(3000)` | Use `actionWaits.json` or Playwright auto-wait |
| Inline locators in `.spec.ts` | Put in Page Object class |
| `waitForCells()` after every grid action | Only after filters/reload |
| Hardcoded folder names `"Contact Documents"` | `cultureDataEn.ContactDocuments` |
| `uploadFiles([path.join(__dirname, 'file')])` | `uploadFiles(['file.pdf'])` — filenames only |
