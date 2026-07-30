import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Badge } from "@/components/ui/badge";

test("renders its children and the default variant", () => {
  render(<Badge>Band 7</Badge>);

  const badge = screen.getByText("Band 7");
  expect(badge).toBeDefined();
  expect(badge.dataset.variant).toBe("default");
});

test("merges a caller className over the variant classes", () => {
  render(<Badge className="text-base">Band 8</Badge>);

  // cn() drops the variant's text-xs in favour of the caller's text-base
  const badge = screen.getByText("Band 8");
  expect(badge.className).toContain("text-base");
  expect(badge.className).not.toContain("text-xs");
});
