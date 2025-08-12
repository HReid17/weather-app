import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import WindStatusCard from "../src/components/MainContent/WindStatusCard";

describe("Wind-Status Card", () => {
    test("Renders correct wind properties", () => {

        // sample speed & direction props
        const speed = 10;
        const dir = 90

        // Act:
        render(<WindStatusCard speed={speed} dir={dir} />)

        // Convert:
        const windSpeedMph = (speed * 2.23694).toFixed(1);
        const windGusts = Math.round(windSpeedMph * 1.6);
        const windDirection = "E"; // 90 degrees = "E"

        // Assert: 
        expect(screen.getByText(`Speed: ${windSpeedMph} Mph`)).toBeInTheDocument();
        expect(screen.getByText(`Estimated Gust: ${windGusts} Mph`)).toBeInTheDocument();
        expect(screen.getByText(`Direction: ${windDirection}`)).toBeInTheDocument();
    });
});
