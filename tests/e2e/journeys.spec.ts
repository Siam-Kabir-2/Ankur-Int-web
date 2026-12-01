import { test,expect } from "@playwright/test";

test("visitor discovers a project and completes a donation simulation",async ({page}) => {
  await page.goto("/projects");await page.getByLabel("Search initiatives").fill("scholarship");await expect(page.getByText("1 initiative found")).toBeVisible();await page.getByRole("link",{name:"Ankur Undergraduate Scholarship",exact:true}).click();await expect(page.getByRole("heading",{level:1})).toHaveText("Ankur Undergraduate Scholarship");await page.getByRole("link",{name:"Support this initiative"}).click();await page.getByRole("button",{name:"$100",exact:true}).click();await page.getByRole("button",{name:"Monthly",exact:true}).click();await page.getByRole("button",{name:"Continue",exact:true}).click();await page.getByRole("button",{name:"Continue",exact:true}).click();await expect(page.getByText("Enter at least two characters for your name.")).toBeVisible();await page.getByLabel("Full name",{exact:true}).fill("Demo Supporter");await page.getByLabel("Email address",{exact:true}).fill("demo@example.com");await page.getByRole("button",{name:"Continue",exact:true}).click();await expect(page.getByRole("heading",{name:"Review your demo contribution."})).toBeVisible();await page.getByRole("button",{name:"Complete demo contribution"}).click();await expect(page).toHaveURL(/donate\/confirmation\?id=demo-/);await expect(page.getByText("This is not a payment confirmation or tax receipt.",{exact:false})).toBeVisible();await page.getByRole("link",{name:"Explore donor dashboard",exact:true}).click();await expect(page.getByText("$500",{exact:true})).toBeVisible();
});

test("administrator creates and edits a shared project",async ({page}) => {
  await page.goto("/admin/projects");await page.getByRole("button",{name:"Create project",exact:true}).click();await page.getByLabel("Project title",{exact:true}).fill("Demo learning garden");await page.getByLabel("Short description",{exact:true}).fill("A sample community learning space for this presentation.");await page.getByLabel("Project overview",{exact:true}).fill("This local example demonstrates a shared record across the website.");await page.getByRole("button",{name:"Save demo record",exact:true}).click();await expect(page.getByRole("row").filter({hasText:"Demo learning garden"})).toBeVisible();await page.getByRole("button",{name:"Edit Demo learning garden",exact:true}).click();await page.getByLabel("Project title",{exact:true}).fill("Demo learning garden revised");await page.getByRole("button",{name:"Save demo record",exact:true}).click();await page.goto("/projects");await page.getByLabel("Search initiatives").fill("garden revised");await page.getByRole("link",{name:"Demo learning garden revised",exact:true}).click();await expect(page.getByRole("heading",{level:1})).toHaveText("Demo learning garden revised");await page.reload();await expect(page.getByRole("heading",{level:1})).toHaveText("Demo learning garden revised");
});

test("finance coordinator validates restrictions, reviews expense, and exports",async ({page}) => {
  await page.goto("/admin/funds");await page.getByRole("button",{name:"Add allocation"}).click();await page.getByLabel("Source fund").selectOption("education-fund");await page.getByLabel("Destination project").selectOption("relief");await page.getByLabel("Amount (USD)",{exact:true}).fill("50");await page.getByRole("button",{name:"Save demo record"}).click();await expect(page.getByText("The Education Fund can only be allocated to education or scholarship projects.")).toBeVisible();await page.getByLabel("Destination project").selectOption("aus");await page.getByRole("button",{name:"Save demo record"}).click();await expect(page.getByText("$2,200",{exact:true})).toBeVisible();await page.goto("/admin/expenses");await page.getByRole("row").filter({hasText:"Learning materials"}).getByRole("button",{name:"View request"}).click();await page.getByRole("button",{name:"Approve sample"}).click();await expect(page.getByRole("row").filter({hasText:"Learning materials"}).getByText("Approved",{exact:true})).toBeVisible();await page.goto("/admin/donations");const download=page.waitForEvent("download");await page.getByRole("button",{name:"Export sample"}).click();expect((await download).suggestedFilename()).toBe("ankur-demo-contributions.csv");
});

test("event coordinator creates an event and a visitor registers",async ({page}) => {
  await page.goto("/admin/events");await page.getByRole("button",{name:"Create event"}).click();await page.getByLabel("Event title",{exact:true}).fill("Demo community workshop");await page.getByLabel("Event date (UTC)",{exact:true}).fill("2026-12-28");await page.getByLabel("Description",{exact:true}).fill("A clearly labeled workshop demonstration for the community.");await page.getByRole("button",{name:"Save demo record"}).click();await page.goto("/events");await page.getByLabel("Search events").fill("workshop");await page.getByRole("link",{name:"Demo community workshop",exact:true}).click();await page.getByRole("button",{name:"Try registration"}).click();await page.getByLabel("Sample name",{exact:true}).fill("Sample Visitor");await page.getByLabel("Sample email",{exact:true}).fill("visitor@example.com");await page.getByRole("button",{name:"Complete demo registration"}).click();await expect(page.getByRole("heading",{name:"Demo registration complete"})).toBeVisible();await page.getByRole("button",{name:"Back to the event"}).click();await expect(page.getByText("49 sample places remaining.",{exact:false})).toBeVisible();
});

test("volunteer application and preferences remain local and anonymous",async ({page}) => {
  await page.goto("/volunteer");await page.getByLabel("Sample name",{exact:true}).fill("Sample Person");await page.getByLabel("Sample email",{exact:true}).fill("sample@example.com");await page.getByLabel("Tell us about your interests and skills").fill("I would like to explore community outreach in this demo.");await page.getByLabel("I understand this is a demo submission.").check();await page.getByRole("button",{name:"Review application"}).click();await page.getByRole("button",{name:"Submit demo application"}).click();await expect(page.getByText("Your demo is complete.")).toBeVisible();await page.goto("/admin/volunteers");await expect(page.getByText("Sample applicant 2",{exact:true})).toBeVisible();await expect(page.getByText("Sample Person",{exact:true})).toHaveCount(0);await page.goto("/donor/preferences");await page.getByLabel("Prefer anonymous recognition").check();await page.getByRole("button",{name:"Save demo preferences"}).click();await page.reload();await expect(page.getByLabel("Prefer anonymous recognition")).toBeChecked();
});

test("transparency and stories show source and demonstration boundaries",async ({page}) => {
  await page.goto("/impact");await expect(page.getByText("Every financial value below is illustrative.",{exact:false})).toBeVisible();await page.getByText("View chart as a data table").click();await expect(page.getByRole("columnheader",{name:"Amount",exact:true})).toBeVisible();await page.goto("/stories/opportunity-through-education");await expect(page.getByText("Based on published information",{exact:true})).toBeVisible();await expect(page.getByRole("link",{name:"Read the original source"})).toHaveAttribute("href","https://ankurintl.org/project/about-aus-scholarships/");
});

test("public and dashboard layouts fit requested widths",async ({page}) => {
  test.setTimeout(180000);
  for(const width of [360,390,768,1024,1280,1440,1920]) {
    await page.setViewportSize({width,height:1000});
    for(const path of ["/","/projects","/impact","/stories","/events","/about","/get-involved","/donate","/admin","/donor/dashboard"]) {
      await page.goto(path);await expect(page.getByRole("heading",{level:1})).toBeVisible();
      const overflow = await page.evaluate(() => ({document:document.documentElement.scrollWidth, viewport:window.innerWidth, offenders:[...document.querySelectorAll("*")].filter(el => el.getBoundingClientRect().right > window.innerWidth + 2).slice(0,8).map(el => ({tag:el.tagName, className:typeof el.className === "string" ? el.className : "", text:el.textContent?.slice(0,60), right:Math.round(el.getBoundingClientRect().right)}))}));expect(overflow.document <= overflow.viewport + 1,`${path} at ${width}px: ${JSON.stringify(overflow)}`).toBe(true);
    }
  }
});

test("mobile menu supports keyboard close and reduced motion",async ({page}) => {
  await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");await page.getByRole("button",{name:"Open navigation"}).click();await expect(page.getByRole("dialog",{name:"Explore Ankur"})).toBeVisible();await page.keyboard.press("Escape");await expect(page.getByRole("dialog")).toHaveCount(0);await expect(page.getByRole("button",{name:"Open navigation"})).toBeFocused();await page.getByRole("button",{name:"Open navigation"}).click();await page.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Our Work"}).click();await expect(page).toHaveURL(/\/projects$/);
});

test("the photo marquee can be paused with a keyboard and honors reduced motion", async ({ page }) => {
  await page.goto("/");
  const track = page.locator(".marquee-track");
  await expect(track).toHaveCSS("animation-play-state", "running");
  await page.getByRole("button", { name: "Pause photo marquee" }).focus();
  await page.keyboard.press("Space");
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await expect(page.getByRole("button", { name: "Play photo marquee" })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(track).toHaveCSS("animation-play-state", "running");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(track).toHaveCSS("animation-name", "none");
  await expect(page.getByRole("button", { name: "Pause photo marquee" })).toBeHidden();
  await page.getByRole("link", { name: "Explore our work" }).click();
  await expect(page).toHaveURL(/#archive-title$/);
  await page.getByRole("link", { name: "All projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("mobile workspace navigation returns focus and opens another module", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/admin");
  const opener = page.getByRole("button", { name: "Open workspace navigation" });
  await opener.click();
  const navigation = page.getByRole("navigation", { name: "admin dashboard navigation" });
  await expect(navigation.getByRole("link", { name: "Overview" })).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await opener.click();
  await navigation.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/admin\/projects$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projects");
});

test("primary navigation indicates the current page and moves keyboard focus into it", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const stories = navigation.getByRole("link", { name: "Stories", exact: true });
  await stories.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Stories and project updates");
  await expect(stories).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("main")).toBeFocused();
  const events = navigation.getByRole("link", { name: "Events", exact: true });
  await events.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Community events");
  await expect(events).toHaveAttribute("aria-current", "page");
});

test("project filters accept deep links, can be cleared, and retain their place during search", async ({ page }) => {
  await page.goto("/projects?category=Scholarships");
  const scholarships = page.getByRole("button", { name: "Scholarships", exact: true });
  await expect(scholarships).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("1 initiative found")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText("6 initiatives found")).toBeVisible();
  const search = page.getByLabel("Search initiatives");
  await search.pressSequentially("tube well");
  await expect(search).toHaveValue("tube well");
  await expect(page.getByText("1 initiative found")).toBeVisible();
  await page.getByText("More filters", { exact: true }).click();
  await expect(page.getByLabel("Project status")).toBeVisible();
});
