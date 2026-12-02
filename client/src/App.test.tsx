import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { MockedProvider } from "@apollo/client/testing";
import { ThemeProvider } from "@mui/material/styles";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { ME_QUERY } from "./graphql/operations";
import { theme } from "./theme";

const meMock = {
  request: { query: ME_QUERY },
  result: { data: { me: null } },
};

function renderAt(path: string) {
  return render(
    <MockedProvider mocks={[meMock]}>
      <ThemeProvider theme={theme}>
        <AuthProvider>
          <MemoryRouter initialEntries={[path]}>
            <App />
          </MemoryRouter>
        </AuthProvider>
      </ThemeProvider>
    </MockedProvider>,
  );
}

describe("App routing", () => {
  it("renders the 404 page for an unknown route", async () => {
    renderAt("/this-route-does-not-exist");

    expect(await screen.findByRole("heading", { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByText(/couldn't find the page/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute("href", "/");
  });

  it("continues to render valid routes", async () => {
    renderAt("/login");

    expect(await screen.findByRole("heading", { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /page not found/i })).not.toBeInTheDocument();
  });
});
