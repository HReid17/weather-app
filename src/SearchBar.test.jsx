import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event"

import SearchBar from "../src/components/MainContent/SearchBar";
import * as api from '../src/services/api';

vi.mock('../src/services/api')

api.locationData.mockResolvedValue([
  { name: "London", lat: 51.5074, lon: -0.1278, country: "UK", state: "England" }
])

api.weatherData.mockResolvedValue([
  { lat: 51.5074, lon: -0.1278 }
])

describe("SearchBar Component", () => {
  test("renders input and buttons correctly", () => {
    render(
      <SearchBar
        setWeatherInfo={() => { }}
        setSubmittedSearch={() => { }}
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

  test("Fetches correct location data based off user Input", async () => {
    render(
      <SearchBar
        setWeatherInfo={() => { }}
        setSubmittedSearch={() => { }} />)

    // Arrange
    const user = userEvent.setup()
    const inputBox = screen.getByPlaceholderText("Search for places eg: London...")

    // Act
    await user.type(inputBox, "London{Enter}")

    // Assert
    expect(api.locationData).toHaveBeenCalledWith("London")
  })

  test("Fetches correct weather data based on co-ordinates", async () => {
    render(
      <SearchBar
        setWeatherInfo={() => { }}
        setSubmittedSearch={() => { }} />)

    // Arrange
    const user = userEvent.setup()
    const inputBox = screen.getByPlaceholderText("Search for places eg: London...")

    // Act
    await user.type(inputBox, "London{Enter}")

    // Assert
    await waitFor(() => {
      expect(api.weatherData).toHaveBeenCalledWith(51.5074, -0.1278);
    });

  })
})
