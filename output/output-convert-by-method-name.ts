// ============================================================
// OUTPUT for: example-convert-by-method-name.txt
// ============================================================
// Migrated from: DMS_Test_Suites\Tags\TagsJobsTestSuite.cs
// Original method: Tags_AddAndDeleteTagsOnTagSettingPage [TC 6107]
// ============================================================

import { test, expect } from '../../../dmsFixtures';
import { envConfig } from '../../../../../../playwright.config';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.Launch(envConfig.URL);
    await loginPage.LoginToApp(envConfig.IfirmUser.username, envConfig.IfirmUser.pass, true);
});

test('[6107] Add and delete tags on Tag Settings page', {
    tag: ['@SeleniumMigration', '@DMS', '@MigratedInSprint2026.17']
}, async ({ iFirmApp }, testInfo) => {
    const ts = Date.now().toString().slice(-9);
    const englishTagName = `EnglishName${ts}`;
    const frenchTagName = `FrenchName${ts}`;
    try {
        await test.step('Step 1: Navigate to Settings → Documents → Tag Settings', async () => {
            await iFirmApp.menuItemsPage().goToDocumentsSection();   // ⚠️ ASSUMED: verify Settings_Documents navigation method
            // ⚠️ ASSUMED: navigateToDMSDocuments, selectSectionLink('TagSettings') — verify in settingsPage PO
            await iFirmApp.settingsDocumentsPage().navigateToDMSDocuments();       // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsPage().selectSectionLink('TagSettings'); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isDisplayed()).toBeTruthy(); // ⚠️ ASSUMED
        });

        await test.step('Step 2: Verify description text on Tag Settings section', async () => {
            expect(await iFirmApp.settingsDocumentsPage().verifySubTextOfTagSettingsSection()).toBeTruthy(); // ⚠️ ASSUMED
        });

        await test.step('Step 3: Add new tag and verify it is created', async () => {
            await iFirmApp.settingsDocumentsTagSettingsPage().clickAddTagButton(); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().verifyIfAddTagDialogBoxIsDisplayed()).toBeTruthy(); // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().enterNewTag(englishTagName, frenchTagName); // ⚠️ ASSUMED
            await iFirmApp.settingsDocumentsTagSettingsPage().clickOnSaveButton(); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(englishTagName)).toBeTruthy(); // ⚠️ ASSUMED
        });

        await test.step('Step 4: Delete tag and verify it is removed', async () => {
            await iFirmApp.settingsDocumentsTagSettingsPage().deleteTag(englishTagName); // ⚠️ ASSUMED
            expect(await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(englishTagName)).toBe(false); // ⚠️ ASSUMED
        });
    } catch (error) {
        testInfo.status = 'failed';
        throw error;
    } finally {
        await test.step('Cleanup: Ensure test tag is deleted if it still exists', async () => {
            try {
                const exists = await iFirmApp.settingsDocumentsTagSettingsPage().isTagExist(englishTagName); // ⚠️ ASSUMED
                if (exists) {
                    await iFirmApp.settingsDocumentsTagSettingsPage().deleteTag(englishTagName); // ⚠️ ASSUMED
                }
            } catch (cleanupError) {
                console.warn(`Cleanup warning (tag deletion): ${cleanupError}`);
            }
        });
    }
});

// ============================================================
// Migrated from: DMS_Test_Suites\DMSGrid\DeleteAndRestoreTestSuite.cs
// Original method: RenameFolderAndValidateGrid [TC 40653]
// ============================================================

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

/*
| Field                  | Value                                                       |
|------------------------|-------------------------------------------------------------|
| Source files           | TagsJobsTestSuite.cs / DeleteAndRestoreTestSuite.cs         |
| Test methods migrated  | 2                                                           |
| TC numbers             | 6107, 40653                                                 |
| Module                 | DMS                                                         |
| Suggested spec path    | src/areas/DMS/Tags/addTags/tests/addDeleteTags.spec.ts      |
| New PO methods created | ~8 assumed for Settings pages (TC 6107) / None (TC 40653)   |
| Assumptions made       | 8 (6107) / 0 (40653) — marked with ⚠️ ASSUMED               |
| Run command            | npx playwright test addDeleteTags.spec.ts --project=DMS -g "6107|40653" |
*/
