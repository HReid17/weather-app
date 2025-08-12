import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import SearchBar from "../src/components/MainContent/SearchBar";

describe("SearchBar Component", () => {
  test("renders input and buttons correctly", () => {
    render(
      <SearchBar
        setWeatherInfo={() => {}}
        setSubmittedSearch={() => {}}
      />
    );

    // Check input placeholder
    expect(
      screen.getByPlaceholderText("Search for places eg: London...")
    ).toBeInTheDocument();

    // Check Save Location button
    expect(
      screen.getByRole("button", { name: /Save Location/i })
    ).toBeInTheDocument();

    // Check My Location button
    expect(
      screen.getByRole("button", { name: /My Location/i })
    ).toBeInTheDocument();
  });
});
