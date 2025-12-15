import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders main navigation", () => {
  render(<App />);
  expect(screen.getByText(/Главная/i)).toBeInTheDocument();
  expect(screen.getByText(/Таблица/i)).toBeInTheDocument();
});
