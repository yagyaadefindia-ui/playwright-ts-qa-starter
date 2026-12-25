# Flaky Test Triage Checklist

Use this checklist to root-cause intermittent E2E failures before turning on retries.

1. **Inspect CI Logs & Artifacts First**
   - Review stack trace, screenshot, video, and Playwright Trace Viewer output from Jenkins or Azure DevOps.
   - Confirm whether the failure is an application defect, environment/network issue, or test code issue.
2. **Eliminate Hard-Coded Waits**
   - Replace fixed `waitForTimeout()` calls with web-first assertions (`expect(locator).toBeVisible()`) or `waitForResponse()`.
3. **Check Locator Resilience**
   - Prefer accessible/semantic locators (`getByRole`, `getByLabel`, `getByTestId`) over fragile CSS/XPath chains.
4. **Verify Test Data Isolation**
   - Ensure parallel tests do not mutate the same user, record, or session state.
5. **Reproduce Consistently**
   - Run the single spec repeatedly with `--repeat-each=10` locally to confirm the root cause is fixed.
