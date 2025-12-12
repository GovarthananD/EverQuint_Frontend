import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "../src/App";

test("create task and see on board", async () => {
  render(<App />);
  fireEvent.click(screen.getByText(/New Task/i));
  const titleInput = screen.getByPlaceholderText(/Title/i) || screen.getByRole('textbox');
  // there are several inputs; find by label is better in expanded forms; here we attempt simple flow:
  const inputs = screen.getAllByRole('textbox');
  // assume first text box is title
  fireEvent.change(inputs[0], { target: { value: "Test task from test" }});
  fireEvent.click(screen.getByText(/Create/i));
  expect(await screen.findByText("Test task from test")).toBeInTheDocument();
});
