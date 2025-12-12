import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "../src/App";

test("filter by priority hides others", async () => {
  render(<App />);
  // create a High task
  fireEvent.click(screen.getByText(/New Task/i));
  const inputs = screen.getAllByRole('textbox');
  fireEvent.change(inputs[0], { target: { value: "High task" }});
  const selects = screen.getAllByRole('combobox');
  fireEvent.change(selects[1], { target: { value: "High" } }); // priority select
  fireEvent.click(screen.getByText(/Create/i));

  // create a Low task
  fireEvent.click(screen.getByText(/New Task/i));
  const inputs2 = screen.getAllByRole('textbox');
  fireEvent.change(inputs2[0], { target: { value: "Low task" }});
  const selects2 = screen.getAllByRole('combobox');
  fireEvent.change(selects2[1], { target: { value: "Low" } });
  fireEvent.click(screen.getByText(/Create/i));

  // filter priority = High
  const filterPriority = screen.getByDisplayValue(/All priorities/i);
  fireEvent.change(filterPriority, { target: { value: "High" }});
  expect(await screen.findByText("High task")).toBeInTheDocument();
  expect(screen.queryByText("Low task")).not.toBeInTheDocument();
});
