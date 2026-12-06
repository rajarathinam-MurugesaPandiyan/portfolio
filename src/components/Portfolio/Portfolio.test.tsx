import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Portfolio } from "./Portfolio";
import { AWARDS_DATA, FEATURED_SLIDES, PERSONAL_INFO } from "../../constants";

describe("Portfolio Component", () => {
  it("renders section header and GitHub Projects button", async () => {
    const user = userEvent.setup();
    const windowOpenSpy = vi
      .spyOn(window, "open")
      .mockImplementation(() => null);

    render(<Portfolio />);
    expect(screen.getByText("Featured")).toBeInTheDocument();
    expect(screen.getByText("Engineering Projects")).toBeInTheDocument();

    const githubBtn = screen.getByRole("button", { name: /github projects/i });
    expect(githubBtn).toBeInTheDocument();

    await user.click(githubBtn);
    expect(windowOpenSpy).toHaveBeenCalledWith(
      PERSONAL_INFO.githubUrl,
      "_blank",
    );

    windowOpenSpy.mockRestore();
  });

  it("renders Honors & Key Achievements recognition section", () => {
    render(<Portfolio />);
    expect(screen.getByText("Recognition")).toBeInTheDocument();
    expect(screen.getByText("Honors & Key Achievements")).toBeInTheDocument();
  });

  it("renders all awards with titles, categories, and authors", () => {
    render(<Portfolio />);
    AWARDS_DATA.forEach((award) => {
      expect(screen.getByText(award.title)).toBeInTheDocument();
      expect(screen.getAllByText(award.category).length).toBeGreaterThanOrEqual(
        1,
      );
      expect(
        screen.getByText(new RegExp(award.author, "i")),
      ).toBeInTheDocument();
      expect(screen.getByText(`• ${award.date}`)).toBeInTheDocument();
    });

    const lottiePlayers = screen.getAllByTestId("lottie-player");
    expect(lottiePlayers.length).toBe(AWARDS_DATA.length);
  });

  it("renders Cinder UI open-source founder spotlight with live docs, GitHub, and interactive preview", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    expect(
      screen.getByText("Founded Open-Source Project"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Cinder UI" }),
    ).toBeInTheDocument();

    const docsLink = screen.getByRole("link", { name: /explore live docs/i });
    expect(docsLink).toHaveAttribute("href", "https://cinderui.tectriad.in/");

    const copyBtn = screen.getByRole("button", {
      name: /copy install command/i,
    });
    await user.click(copyBtn);
    expect(
      screen.getByRole("button", { name: /install command copied/i }),
    ).toBeInTheDocument();

    const tokensTab = screen.getByRole("tab", { name: /css tokens/i });
    await user.click(tokensTab);
    expect(screen.getByText(/--cinder-primary/i)).toBeInTheDocument();
  });

  it("renders Tectriad co-founder spotlight with link to tectriad.in and ecosystem products", () => {
    render(<Portfolio />);

    expect(screen.getByText("Co-Founded Organization")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Tectriad" }),
    ).toBeInTheDocument();

    const tectriadLink = screen.getByRole("link", { name: /visit tectriad/i });
    expect(tectriadLink).toHaveAttribute("href", "https://tectriad.in/");
    expect(screen.getByText("Ethics Of Coding")).toBeInTheDocument();
    expect(screen.getAllByText("Streako").length).toBeGreaterThanOrEqual(2);
  });

  it("renders Callora open-source spotlight with live studio, GitHub repo, copyable brew command, and CLI tab", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    expect(
      screen.getByRole("heading", { level: 3, name: "Callora" }),
    ).toBeInTheDocument();

    const launchLink = screen.getByRole("link", { name: /launch callora/i });
    expect(launchLink).toHaveAttribute("href", "https://callora.tectriad.in/");

    const repoLink = screen.getByRole("link", { name: /github repo/i });
    expect(repoLink).toHaveAttribute(
      "href",
      "https://github.com/Tectriad/callora",
    );

    const copyCalloraBtn = screen.getByRole("button", {
      name: /copy callora install command/i,
    });
    await user.click(copyCalloraBtn);
    expect(
      screen.getByRole("button", { name: /callora command copied/i }),
    ).toBeInTheDocument();

    const cliTab = screen.getByRole("tab", { name: /cli scan/i });
    await user.click(cliTab);
    expect(screen.getByText(/callora detect/i)).toBeInTheDocument();
  });

  it("supports interactive Callora endpoint switching and curated directory filtering", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    // Interactive Callora Studio route switcher
    const healthBtn = screen.getByRole("button", {
      name: /get \/api\/v1\/health/i,
    });
    await user.click(healthBtn);
    expect(screen.getByText("200 OK · 12ms")).toBeInTheDocument();

    const totalProjects = FEATURED_SLIDES.length;

    // Directory category filtering
    const flutterFilter = screen.getByRole("button", { name: "Flutter" });
    await user.click(flutterFilter);
    expect(screen.getByText(`Showing 1 of ${totalProjects}`)).toBeInTheDocument();

    const playStoreLinks = screen.getAllByRole("link", {
      name: /google play \(android\)/i,
    });
    expect(playStoreLinks[0]).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=com.ethicsofcoding.xpensecloud",
    );

    // Directory search & empty state reset
    const searchInput = screen.getByLabelText(/search curated engineering builds/i);
    await user.type(searchInput, "nomatchxyz");
    expect(screen.getByText(`Showing 0 of ${totalProjects}`)).toBeInTheDocument();

    const resetBtn = screen.getByRole("button", { name: /reset filters/i });
    await user.click(resetBtn);
    expect(
      screen.getByText(`Showing ${totalProjects} of ${totalProjects}`),
    ).toBeInTheDocument();
    expect(screen.getByText("#01")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 4, name: "Streako" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 4, name: "Campus Desk" }),
    ).toBeInTheDocument();
  });

  it("renders playable Cinder Hex Dojo mini-challenge and updates streak", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    expect(screen.getByText("Streak: 0")).toBeInTheDocument();
    const hexChoice = screen.getByRole("button", { name: "#CCFF00" });
    await user.click(hexChoice);

    expect(screen.getByText("Streak: 1")).toBeInTheDocument();
    expect(screen.getByText(/exact match/i)).toBeInTheDocument();

    const nextBtn = screen.getByRole("button", { name: /next swatch/i });
    await user.click(nextBtn);
    expect(screen.getByText(/pick the matching hex value above/i)).toBeInTheDocument();
  });
});
