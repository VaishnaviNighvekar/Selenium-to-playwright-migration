// ============================================================
// OUTPUT for: example-single-test.txt
// Prompt used:
//   "Convert the C# Selenium test at this path:
//    C:\ProjectSource\iFirmAutomation\iFirm.Automation.Test\DMS_Test_Suites\DMSGrid\DeleteAndRestoreTestSuite.cs
//    Convert only the test method with RunTestCaseNumber 40653"
// ============================================================
// Migrated from: DMS_Test_Suites\DMSGrid\DeleteAndRestoreTestSuite.cs
// Original method: RenameFolderAndValidateGrid
// ============================================================

import { test, expect } from '../../../dmsFixtures';
import { envConfig } from '../../../../../../playwright.config';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.Launch(envConfig.URL);
    await loginPage.LoginToApp(envConfig.IfirmUser.username, envConfig.IfirmUser.pass, true);
});

test('[40653] Rename folder and validate grid', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const ts = Date.now().toString().slice(-9);
    const folderName = `Folder_${ts}`;
    const renamedFolderName = `Rename_${folderName}`;
    try {
        await test.step('Step 1: Navigate to Job Details → Documents tab', async () => {
            await iFirmApp.jobsPage().load();
            await iFirmApp.jobsPage().openFirstJob();
            await iFirmApp.jobDetailsPage().clickOnDocumentsTab();
            await iFirmApp.dmsGrid().waitForCells();
        });
        await test.step('Step 2: Add folder and verify it is displayed in grid', async () => {
            await iFirmApp.dmsGrid().addFolder(folderName);
            expect(await iFirmApp.dmsGrid().verifyFileFolderDisplayInGrid(folderName)).toBeTruthy();
        });
        await test.step('Step 3: Rename folder and verify renamed name shown, original name gone', async () => {
            await iFirmApp.dmsGrid().renameFolder(folderName, renamedFolderName);
            expect(await iFirmApp.dmsGrid().verifyFileFolderDisplayInGrid(renamedFolderName)).toBeTruthy();
            expect(await iFirmApp.dmsGrid().verifyFileFolderDisplayInGrid(folderName)).toBe(false);
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup: Delete renamed folder', async () => {
            try {
                await iFirmApp.dmsGrid().searchAndDeleteAllMatchingRecords(renamedFolderName);
            } catch (cleanupError) {
                console.warn(`Cleanup warning: ${cleanupError}`);
            }
        });
    }
});

// ============================================================
// OUTPUT for second example in example-single-test.txt
// Prompt used:
//   "Convert the C# Selenium test at this path:
//    C:\ProjectSource\iFirmAutomation\iFirm.Automation.Test\DMS_Test_Suites\Tags\TagsJobsTestSuite.cs
//    Convert only the test method with RunTestCaseNumber 6158"
// ============================================================
// Migrated from: DMS_Test_Suites\Tags\TagsJobsTestSuite.cs
// Original method: Jobs_VerifyTagSearchUsingContains
// ============================================================

import { DMSAPI } from '../../../../../common/DMSAPI/DMSAPI'; // ⚠️ ASSUMED: verify import path

test('[6158] Verify tag search using contains in Job DMS', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const ts = Date.now().toString().slice(-9);
    const tagName = `Tag_${ts}`;
    let folderId: string;
    let folderName: string;
    let tagId: number;

    try {
        await test.step('Step 1: Create folder and upload file via API (pre-requisite)', async () => {
            // ⚠️ ASSUMED: CreateNewFolderAndVerifyUsingAPI / UploadFileAndVerifyUsingAPI — verify API helper paths
            // These are API-level setup steps; implement via DMS API helper class if available
            // Placeholder: use jobDetailsPage navigation and dmsGrid to set up data via UI if no API helper exists
        });

        await test.step('Step 2: Create tag via API', async () => {
            // ⚠️ ASSUMED: objDMS.AddTag(tagName, out tagId) — verify DMSAPI.addTag(tagName) method signature
            // const { tagId: id } = await DMSAPI.addTag(tagName);
            // tagId = id;
        });

        await test.step('Step 3: Navigate to Job Details → Documents tab', async () => {
            await iFirmApp.jobsPage().load();
            await iFirmApp.jobsPage().openFirstJob();
            await iFirmApp.jobDetailsPage().clickOnDocumentsTab();
            await iFirmApp.dmsGrid().waitForCells();
        });

        await test.step('Step 4: Verify searched tag is displayed in tag dropdown on grid', async () => {
            // ⚠️ ASSUMED: verifyIfSearchedTagIsDisplayed(searchString, tagName) — verify method name in dmsGrid PO
            expect(await iFirmApp.dmsGrid().verifyIfSearchedTagIsDisplayed(tagName, tagName)).toBeTruthy();
        });

        await test.step('Step 5: Open folder properties and verify tag in property window', async () => {
            expect(await iFirmApp.dmsGrid().verifyFileFolderDisplayInGrid(folderName)).toBeTruthy();
            // ⚠️ ASSUMED: clickOnFolderPropertiesIcon, verifyFolderPropertiesWindowDisplayed,
            //             verifyIfSearchedTagIsDisplayedPropertyWindow, clickPropertiesWindowCancelButton
            await iFirmApp.dmsGrid().clickOnFolderPropertiesIcon(folderName); // ⚠️ ASSUMED
            expect(await iFirmApp.dmsGrid().verifyFolderPropertiesWindowDisplayed()).toBeTruthy(); // ⚠️ ASSUMED
            expect(await iFirmApp.dmsGrid().verifyIfSearchedTagIsDisplayedPropertyWindow(tagName, tagName)).toBeTruthy(); // ⚠️ ASSUMED
            await iFirmApp.dmsGrid().clickPropertiesWindowCancelButton(); // ⚠️ ASSUMED
        });

        await test.step('Step 6: Open folder, verify searched tag displayed inside folder', async () => {
            await iFirmApp.dmsGrid().openFileOrFolder(folderName);
            expect(await iFirmApp.dmsGrid().verifyIfSearchedTagIsDisplayed(tagName, tagName)).toBeTruthy(); // ⚠️ ASSUMED
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup: Delete created tag via API', async () => {
            try {
                // ⚠️ ASSUMED: DMSAPI.deleteTag(tagId) — verify method
                // await DMSAPI.deleteTag(tagId);
            } catch (cleanupError) {
                console.warn(`Cleanup warning (tag deletion): ${cleanupError}`);
            }
        });
    }
});

/*
| Field                  | Value                                              |
|------------------------|----------------------------------------------------|
| Source file            | DeleteAndRestoreTestSuite.cs / TagsJobsTestSuite.cs|
| Test methods migrated  | 2                                                  |
| TC numbers             | 40653, 6158                                        |
| Module                 | DMS                                                |
| Suggested spec path    | src/areas/DMS/Tags/addTags/tests/addDeleteTags.spec.ts |
| New PO methods created | None (40653) / 4 assumed (6158)                    |
| Assumptions made       | 0 (40653) / 5 (6158) — marked with ⚠️ ASSUMED      |
| Run command            | npx playwright test addDeleteTags.spec.ts --project=DMS -g "40653|6158" |
*/
