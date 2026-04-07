/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

/**
 * Tests for the Application panel sidebar refresh including ARIA roles,
 * focus behavior, and keyboard navigation.
 */

add_task(async function testSidebarRendersWithTablistRole() {
  await openNewTabAndApplicationPanel();
  const doc = gDevTools
    .getToolbox(gBrowser.selectedTab)
    .getCurrentPanel()
    .panelWin.document;

  const sidebarList = doc.querySelector(".sidebar__list");
  ok(sidebarList, "Sidebar list is rendered");
  is(
    sidebarList.getAttribute("role"),
    "tablist",
    "Sidebar list has tablist role"
  );
  is(
    sidebarList.getAttribute("aria-orientation"),
    "vertical",
    "Sidebar list has vertical orientation"
  );

  await closeApplicationPanel();
});

add_task(async function testSidebarItemsHaveTabRole() {
  await openNewTabAndApplicationPanel();
  const doc = gDevTools
    .getToolbox(gBrowser.selectedTab)
    .getCurrentPanel()
    .panelWin.document;

  const sidebarItems = doc.querySelectorAll(".sidebar-item");
  ok(sidebarItems.length >= 2, "At least 2 sidebar items rendered");

  for (const item of sidebarItems) {
    is(item.getAttribute("role"), "tab", "Sidebar item has tab role");
    is(
      item.getAttribute("tabindex"),
      "0",
      "Sidebar item is keyboard focusable"
    );
  }

  await closeApplicationPanel();
});

add_task(async function testSidebarItemSelectedState() {
  await openNewTabAndApplicationPanel();
  const doc = gDevTools
    .getToolbox(gBrowser.selectedTab)
    .getCurrentPanel()
    .panelWin.document;

  const selectedItem = doc.querySelector(".sidebar-item--selected");
  ok(selectedItem, "One sidebar item is selected");
  is(
    selectedItem.getAttribute("aria-selected"),
    "true",
    "Selected item has aria-selected=true"
  );

  const unselectedItems = doc.querySelectorAll(
    ".sidebar-item:not(.sidebar-item--selected)"
  );
  for (const item of unselectedItems) {
    is(
      item.getAttribute("aria-selected"),
      "false",
      "Unselected items have aria-selected=false"
    );
  }

  await closeApplicationPanel();
});

add_task(async function testSidebarKeyboardNavigation() {
  await openNewTabAndApplicationPanel();
  const doc = gDevTools
    .getToolbox(gBrowser.selectedTab)
    .getCurrentPanel()
    .panelWin.document;

  const manifestItem = doc.querySelector(".js-sidebar-manifest");
  ok(manifestItem, "Manifest sidebar item exists");

  // Focus and activate with Enter key
  manifestItem.focus();
  EventUtils.synthesizeKey("KEY_Enter");

  await waitUntil(
    () => doc.querySelector(".js-manifest-page"),
    "Manifest page should be displayed after Enter key activation"
  );

  ok(
    doc.querySelector(".js-manifest-page"),
    "Manifest page displayed after keyboard activation"
  );

  // Navigate back to service workers with Space key
  const swItem = doc.querySelector(".js-sidebar-service-workers");
  swItem.focus();
  EventUtils.synthesizeKey(" ");

  await waitUntil(
    () => doc.querySelector(".js-service-workers-page"),
    "Service workers page should be displayed after Space key activation"
  );

  ok(
    doc.querySelector(".js-service-workers-page"),
    "Service Workers page displayed after Space key activation"
  );

  await closeApplicationPanel();
});

add_task(async function testSidebarItemFocusVisible() {
  await openNewTabAndApplicationPanel();
  const doc = gDevTools
    .getToolbox(gBrowser.selectedTab)
    .getCurrentPanel()
    .panelWin.document;

  const sidebarItem = doc.querySelector(".sidebar-item");
  sidebarItem.focus();

  const computedStyle = doc.defaultView.getComputedStyle(sidebarItem);
  // Verify that focus styling properties are applied (outline should be present)
  ok(
    computedStyle.outlineStyle !== "none" || computedStyle.boxShadow !== "none",
    "Focused sidebar item has visible focus indicator"
  );

  await closeApplicationPanel();
});

add_task(async function testRegistrationCardBorderRadius() {
  await openNewTabAndApplicationPanel(SERVICE_WORKER_URL);
  const doc = gDevTools
    .getToolbox(gBrowser.selectedTab)
    .getCurrentPanel()
    .panelWin.document;

  await waitUntil(() => doc.querySelector(".registration"));
  const registration = doc.querySelector(".registration");
  ok(registration, "Registration card is rendered");

  const computedStyle = doc.defaultView.getComputedStyle(registration);
  isnot(
    computedStyle.borderRadius,
    "0px",
    "Registration card has border radius"
  );
  isnot(
    computedStyle.borderStyle,
    "none",
    "Registration card has border"
  );

  await closeApplicationPanel();
});
