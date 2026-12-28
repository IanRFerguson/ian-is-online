import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import App from "./App";
import theme from "./theme";
import { featuredProjects } from "./content/projects";
import { experience } from "./content/experience";

beforeEach(() => {
  global.fetch = jest.fn((url: RequestInfo | URL) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(
          String(url).includes("/api/medium")
            ? { articles: [{ title: "A test post", link: "https://example.com", date: "June 1, 2026" }] }
            : {}
        ),
    } as Response)
  ) as jest.Mock;
});

// Renders the app and waits for the Writing section's fetch to settle.
const renderApp = async () => {
  render(
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  );
  await screen.findByText("A test post");
};

test("renders the hero and every section", async () => {
  await renderApp();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Howdy, I'm Ian.");
  for (const title of ["About", "Experience", "Projects", "Writing", "Contact"]) {
    expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
  }
});

test("renders every featured project and company", async () => {
  await renderApp();
  for (const project of featuredProjects) {
    expect(screen.getByRole("heading", { level: 3, name: project.name })).toBeInTheDocument();
  }
  for (const company of experience) {
    expect(screen.getAllByText(company.name).length).toBeGreaterThan(0);
  }
});

test("loads articles from the API", async () => {
  await renderApp();
  expect(screen.getByRole("link", { name: /A test post/ })).toHaveAttribute("href", "https://example.com");
});
