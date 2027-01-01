import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

// The real module uses webpack's require.context, which Jest does not have.
jest.mock("./works", () => {
  const work = (name, year, title, number) => ({
    name, year, title, number, width: 4, height: 5, src: `${name}.jpg`, thumb: `${name}-thumb.jpg`, alt: name,
  });
  const works = [work("b", "2026", "Second", 2), work("a", "2025", "First", 1)];
  return { galleryWorks: works, homeWorks: works };
});
jest.mock("react-markdown", () => ({ children }) => children);
jest.mock("remark-gfm", () => () => {});
jest.mock("rehype-raw", () => () => {});

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  // jsdom has no modal dialogs.
  window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  window.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

const visit = (path) => {
  window.history.pushState({}, "", path);
  render(<App />);
};

test.each([
  ["/", "SooNee"],
  ["/home", "SooNee"],
  ["/gallery", "Gallery"],
  ["/about", "About the artist"],
  ["/media", "Media & Press"],
  ["/articles", "Media & Press"],
  ["/cv", "Lee Soon Hee"],
  ["/upload", "Page Not Found"],
])("%s renders its page", (path, heading) => {
  visit(path);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
});

test("gallery viewer opens, steps, wraps round and closes", () => {
  visit("/gallery");
  fireEvent.click(screen.getByRole("button", { name: "View Second" }));
  expect(screen.getByAltText("Second")).toBeInTheDocument();
  expect(screen.getByText("No. 2")).toBeInTheDocument();
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
  expect(screen.getByAltText("First")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Next painting" }));
  expect(screen.getByAltText("Second")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
