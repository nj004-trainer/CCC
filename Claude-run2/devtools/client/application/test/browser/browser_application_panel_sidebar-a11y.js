/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

/**
 * Check that the sidebar has correct accessibility attributes after the refresh.
 */

add_task(async function test_sidebar_tablist_role() {
  info("Test that the sidebar uses tablist/tab roles for accessibility");

  await enableApplicationPanel();
  const { panel, tab, commands } = await openNewTabAndApplicationPanel();
  const doc = panel.panelWin.document;

  info("Waiting for the sidebar to be displayed");
  await waitUntil(() => doc.querySelector(".js-sidebar") !== null);

  const list = doc.querySelector(".sidebar__list");
  is(list.getAttribute("role"), "tablist", "Sidebar list has tablist role");

  const items = doc.querySelectorAll(".sidebar-item");
  ok(items.length >= 2, "There are at least 2 sidebar items");

  for (const item of items) {
    is(item.getAttribute("role"), "tab", "Sidebar item has tab role");
    is(item.getAttribute("tabindex"), "0", "Sidebar item is focusable");
    ok(
      item.hasAttribute("aria-selected"),
      "Sidebar item has aria-selected attribute"
    );
  }

  info("Check that the default selected item is service-workers");
  const swItem = doc.querySelector(".js-sidebar-service-workers");
  is(
    swItem.getAttribute("aria-selected"),
    "true",
    "Service Workers tab is selected by default"
  );

  const manifestItem = doc.querySelector(".js-sidebar-manifest");
  is(
    manifestItem.getAttribute("aria-selected"),
    "false",
    "Manifest tab is not selected"
  );

  info("Check keyboard activation of sidebar items");
  manifestItem.focus();
  EventUtils.synthesizeKey("Enter", {}, doc.defaultView);
  await waitUntil(() => doc.querySelector(".js-manifest-page") !== null);
  ok(true, "Manifest page activated via Enter key");

  is(
    manifestItem.getAttribute("aria-selected"),
    "true",
    "Manifest tab is now selected after keyboard activation"
  );

  info("Check tabpanel role on content area");
  const tabpanel = doc.querySelector("[role='tabpanel']");
  ok(tabpanel, "Content area has tabpanel role");

  info("Closing the tab.");
  await commands.client.waitForRequestsToSettle();
  await BrowserTestUtils.removeTab(tab);
});
