import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Hero } from "./Hero";
import { HERO_DATA, PERSONAL_INFO } from "../../constants";

describe("Hero Component", () => {
  it("renders greeting badge, name, and role", () => {
    render(<Hero />);
    expect(screen.getByText(HERO_DATA.badge)).toBeInTheDocument();
    expect(screen.getByText(HERO_DATA.highlightName)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      HERO_DATA.role,
    );
  });

  it("renders quote text correctly", () => {
    render(<Hero />);
    HERO_DATA.quote.forEach((line) => {
      expect(screen.getByText(new RegExp(line, "i"))).toBeInTheDocument();
    });
  });

  it("omits personal portrait image for clean typographic layout", () => {
    render(<Hero />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders action buttons and handles View Projects click", async () => {
    const user = userEvent.setup();
    const section = document.createElement("section");
    section.id = "project";
    document.body.appendChild(section);

    render(<Hero />);
    const viewProjectsBtn = screen.getByRole("button", {
      name: /view projects/i,
    });
    expect(viewProjectsBtn).toBeInTheDocument();

    await user.click(viewProjectsBtn);
    expect(window.scrollTo).toHaveBeenCalled();

    document.body.removeChild(section);
  });

  it("renders Download CV button and triggers download anchor", async () => {
    const user = userEvent.setup();
    const anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    render(<Hero />);
    const downloadBtn = screen.getByRole("button", { name: /download cv/i });
    expect(downloadBtn).toBeInTheDocument();

    await user.click(downloadBtn);
    expect(anchorClickSpy).toHaveBeenCalled();
    anchorClickSpy.mockRestore();
  });

  it("renders social media pills with valid outbound links", () => {
    render(<Hero />);
    const githubLink = screen.getByTitle("GitHub Profile");
    const linkedinLink = screen.getByTitle("LinkedIn Profile");
    const youtubeLink = screen.getByTitle("YouTube Channel");

    expect(githubLink).toHaveAttribute("href", PERSONAL_INFO.githubUrl);
    expect(linkedinLink).toHaveAttribute("href", PERSONAL_INFO.linkedinUrl);
    expect(youtubeLink).toHaveAttribute("href", PERSONAL_INFO.youtubeUrl);
  });

  it("renders Co-founder of Tectriad and Founder of Cinder UI badges", () => {
    render(<Hero />);
    expect(screen.getByText(HERO_DATA.coFounderChipText)).toBeInTheDocument();
    expect(screen.getByText(HERO_DATA.founderChipText)).toBeInTheDocument();
  });

  it("rotates Dev Watcher quips when poked and renders mood shortcuts", async () => {
    const user = userEvent.setup();
    render(<Hero />);

    const watcherBtn = screen.getByRole("button", {
      name: /poke the dev watcher/i,
    });
    expect(screen.getByText(/scanning clean builds/i)).toBeInTheDocument();
    await user.click(watcherBtn);
    expect(screen.getByText(/callora detect/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /play hex dojo/i }),
    ).toBeInTheDocument();
  });

  it("renders experience rating and years of experience", () => {
    render(<Hero />);
    expect(screen.getByText(HERO_DATA.experienceStars)).toBeInTheDocument();
    expect(screen.getByText(HERO_DATA.experienceNumber)).toBeInTheDocument();
  });
});
