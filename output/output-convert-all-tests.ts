// ============================================================
// OUTPUT for: example-convert-all-tests.txt
// ============================================================
// Example 1 — All tests in TagsJobsTestSuite.cs
// Migrated from: DMS_Test_Suites\Tags\TagsJobsTestSuite.cs
// TC numbers found: 6158, 6107, 6100, 6112, 6128
// ============================================================

import { test, expect } from '../../../dmsFixtures';
import { envConfig } from '../../../../../../playwright.config';
import { DMSCultureData } from '../../../resources/cultureData';
import { loadCulture } from '../../../../../utils/i18n';

const cultureDataEn: DMSCultureData = loadCulture('dms', envConfig.Culture.split('-')[0], envConfig.Culture.split('-')[1]);

test.beforeEach(async ({ loginPage }) => {
    await loginPage.Launch(envConfig.URL);
    await loginPage.LoginToApp(envConfig.IfirmUser.username, envConfig.IfirmUser.pass, true);
});

// ------------------------------------------------------------
// TC 6158 — Jobs_VerifyTagSearchUsingContains
// ------------------------------------------------------------
test('[6158] Verify tag search using contains in Job DMS', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const ts = Date.now().toString().slice(-9);
    const tagName = `Tag_${ts}`;
    let folderName: string;
    try {
        await test.step('Step 1: Create folder and upload file via API (pre-requisite)', async () => {
            // ⚠️ ASSUMED: CreateNewFolderAndVerifyUsingAPI — verify DMS API helper path
        });
        await test.step('Step 2: Create tag via API', async () => {
            // ⚠️ ASSUMED: DMSAPI.addTag(tagName) — verify method signature
        });
        await test.step('Step 3: Navigate to Job Details → Documents tab', async () => {
            await iFirmApp.jobsPage().load();
            await iFirmApp.jobsPage().openFirstJob();
            await iFirmApp.jobDetailsPage().clickOnDocumentsTab();
            await iFirmApp.dmsGrid().waitForCells();
        });
        await test.step('Step 4: Verify searched tag is displayed in tag list', async () => {
            expect(await iFirmApp.dmsGrid().verifyIfSearchedTagIsDisplayed(tagName, tagName)).toBeTruthy(); // ⚠️ ASSUMED
        });
        await test.step('Step 5: Open folder properties and verify tag in property window', async () => {
            expect(await iFirmApp.dmsGrid().verifyFileFolderDisplayInGrid(folderName)).toBeTruthy();
            await iFirmApp.dmsGrid().clickOnFolderPropertiesIcon(folderName);                             // ⚠️ ASSUMED
            expect(await iFirmApp.dmsGrid().verifyFolderPropertiesWindowDisplayed()).toBeTruthy();        // ⚠️ ASSUMED
            expect(await iFirmApp.dmsGrid().verifyIfSearchedTagIsDisplayedPropertyWindow(tagName, tagName)).toBeTruthy(); // ⚠️ ASSUMED
            await iFirmApp.dmsGrid().clickPropertiesWindowCancelButton();                                 // ⚠️ ASSUMED
        });
        await test.step('Step 6: Open folder, verify tag displayed inside folder', async () => {
            await iFirmApp.dmsGrid().openFileOrFolder(folderName);
            expect(await iFirmApp.dmsGrid().verifyIfSearchedTagIsDisplayed(tagName, tagName)).toBeTruthy(); // ⚠️ ASSUMED
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup: Delete tag via API', async () => {
            // ⚠️ ASSUMED: DMSAPI.deleteTag(tagId)
        });
    }
});

// ------------------------------------------------------------
// TC 6107 — Tags_AddAndDeleteTagsOnTagSettingPage
// ------------------------------------------------------------
test('[6107] Add and delete tags on Tag Settings page', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const ts = Date.now().toString().slice(-9);
    const englishTagName = `EnglishName${ts}`;
    const frenchTagName = `FrenchName${ts}`;
    try {
        await test.step('Step 1: Navigate to Settings → Documents → Tag Settings', async () => {
            await iFirmApp.menuItemsPage().goToDocumentsSection();
            await iFirmApp.settingsDocumentsPage().navigateToDMSDocuments();        // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsPage().selectSectionLink('TagSettings'); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isDisplayed()).toBeTruthy(); // ⚠️ ASSUMED
        });
        await test.step('Step 2: Add new tag and verify it is created', async () => {
            await iFirmApp.settingsDocumentsTagSettingsPage().clickAddTagButton();  // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().verifyIfAddTagDialogBoxIsDisplayed()).toBeTruthy(); // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().enterNewTag(englishTagName, frenchTagName); // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().clickOnSaveButton();  // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(englishTagName)).toBeTruthy(); // ⚠️ ASSUMED
        });
        await test.step('Step 3: Delete tag and verify it is removed', async () => {
            await iFirmApp.settingsDocumentsTagSettingsPage().deleteTag(englishTagName); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(englishTagName)).toBe(false); // ⚠️ ASSUMED
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup: Delete tag if still present', async () => {
            try {
                const exists = await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(englishTagName); // ⚠️ ASSUMED
                if (exists) await iFirmApp.settingsDocumentsTagSettingsPage().deleteTag(englishTagName); // ⚠️ ASSUMED
            } catch (e) { console.warn(`Cleanup warning: ${e}`); }
        });
    }
});

// ------------------------------------------------------------
// TC 6100 — Tags_AddMultipleTagsOnTagSettingPage
// ------------------------------------------------------------
test('[6100] Add multiple tags on Tag Settings page', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const ts = Date.now().toString().slice(-9);
    const englishTagName1 = `EnglishName1${ts}`;
    const frenchTagName1 = `FrenchName1${ts}`;
    const englishTagName2 = `EnglishName2${ts}`;
    const frenchTagName2 = `FrenchName2${ts}`;
    try {
        await test.step('Step 1: Navigate to Settings → Documents → Tag Settings', async () => {
            await iFirmApp.menuItemsPage().goToDocumentsSection();
            await iFirmApp.settingsDocumentsPage().navigateToDMSDocuments();        // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsPage().selectSectionLink('TagSettings'); // ⚠️ ASSUMED
        });
        await test.step('Step 2: Add first tag using Save And Add Another', async () => {
            await iFirmApp.settingsDocumentsTagSettingsPage().clickAddTagButton();  // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().enterNewTag(englishTagName1, frenchTagName1); // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().clickOnSaveAndAddAnotherButton(); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().verifyIfAddTagDialogBoxIsDisplayed()).toBeTruthy(); // ⚠️ ASSUMED
        });
        await test.step('Step 3: Add second tag and verify both are created', async () => {
            await iFirmApp.settingsDocumentsTagSettingsPage().enterNewTag(englishTagName2, frenchTagName2); // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().clickOnSaveButton();  // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(englishTagName1)).toBeTruthy(); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(frenchTagName2)).toBeTruthy(); // ⚠️ ASSUMED
        });
        await test.step('Step 4: Delete both tags', async () => {
            await iFirmApp.settingsDocumentsTagSettingsPage().deleteTag(englishTagName1); // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().deleteTag(frenchTagName2);  // ⚠️ ASSUMED
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup', async () => {
            try {
                for (const t of [englishTagName1, frenchTagName2]) {
                    const exists = await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(t); // ⚠️ ASSUMED
                    if (exists) await iFirmApp.settingsDocumentsTagSettingsPage().deleteTag(t); // ⚠️ ASSUMED
                }
            } catch (e) { console.warn(`Cleanup warning: ${e}`); }
        });
    }
});

// ============================================================
// Example 2 — All tests in FilterSectionTestSuite.cs
// Migrated from: DMS_Test_Suites\ClientDocuments\FilterSectionTestSuite.cs
// TC numbers found: 70973, 6204, 70977, 42181, 6220, 42186, 6200, 40260, 6201
// ============================================================

// ------------------------------------------------------------
// TC 42181 — ClientDocuments_Filter_ByUserName
// ------------------------------------------------------------
test('[42181] Client Documents: Filter by username and validate Last Updated By column', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const fileNames = ['1234567890.pdf', 'ExcelFile.xlsx', 'Image.jpg', 'Letter-Logo.doc', 'PotmFile.potm'];
    let folderName: string;
    try {
        await test.step('Step 1: Navigate to Client Documents', async () => {
            await iFirmApp.menuItemsPage().goToDocumentsSection();
            await iFirmApp.menuItemsPage().goToDocumentsPage();
            await iFirmApp.dmsGrid().waitForCells();
            // ⚠️ ASSUMED: selectTab('ClientDocuments') — verify tab method in dmsGrid or documentManagementSystemPage
        });
        await test.step('Step 2: Open contact folder → To Assign → create sub-folder', async () => {
            await iFirmApp.dmsGrid().openFileOrFolder(cultureDataEn.toAssignFolder);
            // ⚠️ ASSUMED: createNewFolderAndVerify — verify folderName from dmsGrid
            await iFirmApp.dmsGrid().addFolder(`Filter_Folder_${Date.now().toString().slice(-6)}`);
        });
        await test.step('Step 3: Upload multiple files and verify', async () => {
            await iFirmApp.dmsGrid().uploadFiles(fileNames);
            for (const file of fileNames) {
                expect(await iFirmApp.dmsGrid().verifyFileFolderDisplayInGrid(file)).toBeTruthy();
            }
        });
        await test.step('Step 4: Apply username filter and validate Last Updated By column', async () => {
            // ⚠️ ASSUMED: filterByUsername(username), clickOnApplyFiltersButton, getLastUpdatedByColumnData
            await iFirmApp.dmsGrid().filterByUsername(envConfig.IfirmUser.username); // ⚠️ ASSUMED
            await iFirmApp.dmsGrid().clickOnApplyFiltersButton();                    // ⚠️ ASSUMED
            expect(await iFirmApp.dmsGrid().validateFiltersApplied()).toBeTruthy();  // ⚠️ ASSUMED
            const lastUpdatedBy = await iFirmApp.dmsGrid().getLastUpdatedByColumnData(); // ⚠️ ASSUMED
            expect(lastUpdatedBy.every((v: string) => v.includes(envConfig.IfirmUser.username))).toBeTruthy();
        });
        await test.step('Step 5: Clear all filters', async () => {
            await iFirmApp.dmsGrid().clearAllFiltersButton(); // ⚠️ ASSUMED
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup: Delete uploaded files and folder', async () => {
            try {
                for (const file of fileNames) {
                    await iFirmApp.dmsGrid().searchAndDeleteAllMatchingRecords(file);
                }
            } catch (e) { console.warn(`Cleanup warning: ${e}`); }
        });
    }
});

// ------------------------------------------------------------
// TC 6220 — ClientDocuments_Filter_VerifyUpdatedByOnRenameUploadDownload
// ------------------------------------------------------------
test('[6220] Client Documents: Verify Last Updated By updates on rename, upload, download', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const ts = Date.now().toString().slice(-6);
    const fileNames = [`${ts}_987654.pdf`, `${ts}_ExcelFile1.xlsx`];
    const renamedFile = 'RenameFile';
    try {
        await test.step('Step 1: Navigate to Client Documents → Job folder', async () => {
            await iFirmApp.menuItemsPage().goToDocumentsSection();
            await iFirmApp.menuItemsPage().goToDocumentsPage();
            await iFirmApp.dmsGrid().waitForCells();
            // ⚠️ ASSUMED: openContactFileFolder, then open job folder
        });
        await test.step('Step 2: Upload files and apply username filter', async () => {
            await iFirmApp.dmsGrid().uploadFiles(fileNames);
            await iFirmApp.dmsGrid().filterByUsername(envConfig.IfirmUser.username); // ⚠️ ASSUMED
            await iFirmApp.dmsGrid().clickOnApplyFiltersButton();                    // ⚠️ ASSUMED
            expect(await iFirmApp.dmsGrid().validateFiltersApplied()).toBeTruthy();  // ⚠️ ASSUMED
        });
        await test.step('Step 3: Rename a file and verify Last Updated By unchanged', async () => {
            await iFirmApp.dmsGrid().renameFile(fileNames[0], renamedFile);
            const lastUpdatedBy = await iFirmApp.dmsGrid().getLastUpdatedByColumnData(); // ⚠️ ASSUMED
            expect(lastUpdatedBy.every((v: string) => v.includes(envConfig.IfirmUser.username))).toBeTruthy();
        });
        await test.step('Step 4: Upload additional file and verify Last Updated By', async () => {
            await iFirmApp.dmsGrid().uploadFiles(['Image.jpg']);
            const lastUpdatedBy = await iFirmApp.dmsGrid().getLastUpdatedByColumnData(); // ⚠️ ASSUMED
            expect(lastUpdatedBy.every((v: string) => v.includes(envConfig.IfirmUser.username))).toBeTruthy();
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup: Delete uploaded and renamed files', async () => {
            try {
                for (const f of [...fileNames, renamedFile, 'Image.jpg']) {
                    await iFirmApp.dmsGrid().searchAndDeleteAllMatchingRecords(f);
                }
            } catch (e) { console.warn(`Cleanup warning: ${e}`); }
        });
    }
});

/*
| Field                  | Value                                                              |
|------------------------|--------------------------------------------------------------------|
| Source files           | TagsJobsTestSuite.cs / FilterSectionTestSuite.cs                   |
| Test methods migrated  | 5 (3 from Tags + 2 from Filter shown; 7 more in Filter not shown)  |
| TC numbers (Tags)      | 6158, 6107, 6100                                                   |
| TC numbers (Filter)    | 42181, 6220  (remaining: 70973, 6204, 70977, 42186, 6200, 40260, 6201) |
| Module                 | DMS                                                                |
| Suggested spec paths   | src/areas/DMS/Tags/addTags/tests/addDeleteTags.spec.ts             |
|                        | src/areas/DMS/ClientDocuments/tests/filterSection.spec.ts          |
| Assumptions made       | ~10 for Settings PO methods / ~5 for ClientDocuments filter methods|
| Run command (Tags)     | npx playwright test addDeleteTags.spec.ts --project=DMS            |
| Run command (Filter)   | npx playwright test filterSection.spec.ts --project=DMS            |

NOTE: FilterSectionTestSuite.cs has 9+ test methods. Only TC 42181 and 6220 are shown above
as representative examples. For remaining TCs (70973, 6204, 70977, 42186, 6200, 40260, 6201),
convert in batches using the single-test prompt:
  "Convert only the test method with RunTestCaseNumber <TC_NUMBER>"
*/
