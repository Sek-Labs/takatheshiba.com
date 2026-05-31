import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { App } from "./main";

describe("Taka the Shiba site", () => {
  it("renders Taka site details", () => {
    render(<App />);

    expect(screen.getAllByText(/Taka the Shiba/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Official Shiba headquarters/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Photo archive/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Updates/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/takatheshiba.com/i)).toBeInTheDocument();
    expect(screen.getAllByText(/isaachsek@gmail.com/i).length).toBeGreaterThan(0);
  });

  it("has a maintainer link pointing to isaacsek.com", () => {
    render(<App />);

    const isaacLinks = screen.getAllByRole("link", { name: /Isaac Sek/i });
    expect(isaacLinks.length).toBeGreaterThan(0);
    expect(isaacLinks[0]).toHaveAttribute("href", "https://isaacsek.com");
  });

  it("has at least one mailto link for Isaac", () => {
    const { container } = render(<App />);

    const mailtoLinks = container.querySelectorAll(
      'a[href="mailto:isaachsek@gmail.com"]'
    );
    expect(mailtoLinks.length).toBeGreaterThanOrEqual(1);
  });

  describe("landmark structure", () => {
    it("has a banner landmark (header)", () => {
      render(<App />);

      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("has a main landmark", () => {
      render(<App />);

      expect(screen.getByRole("main")).toBeInTheDocument();
    });

    it("has a contentinfo landmark (footer)", () => {
      render(<App />);

      expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });

    it("does not nest header or footer inside main", () => {
      const { container } = render(<App />);

      const mainEl = container.querySelector("main");
      expect(mainEl).not.toBeNull();
      expect(mainEl!.querySelector("header")).toBeNull();
      expect(mainEl!.querySelector("footer")).toBeNull();
    });
  });

  it("keeps policy links compact in the footer", () => {
    render(<App />);

    const footerNav = screen.getByRole("navigation", {
      name: /Company links/i,
    });
    const links = Array.from(footerNav.querySelectorAll("a")).map((link) => link.textContent);

    expect(links).toEqual(expect.arrayContaining(["Privacy", "Terms", "Cookies", "Email"]));
    expect(screen.queryByText(/This company website does not set non-essential cookies/i)).not.toBeInTheDocument();
  });

  it("does not apply card class to the contact section", () => {
    const { container } = render(<App />);

    const contactSection = container.querySelector(".contact");
    expect(contactSection).toBeInTheDocument();
    expect(contactSection).not.toHaveClass("card");
  });

  it("has a photo archive link in the highlights section", () => {
    const { container } = render(<App />);

    const productsSection = container.querySelector("#highlights");
    expect(productsSection).not.toBeNull();

    const photoLink = productsSection!.querySelector(
      'a[href="mailto:isaachsek@gmail.com"]'
    );
    expect(photoLink).not.toBeNull();
    expect(photoLink!.textContent).toMatch(/Taka photo/i);
  });
});
