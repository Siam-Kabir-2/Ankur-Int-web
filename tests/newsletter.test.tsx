import { render,screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect,it } from "vitest";
import { Newsletter } from "@/features/organization/newsletter";
it("validates email and provides an honest non-subscription confirmation",async () => {const user=userEvent.setup();render(<Newsletter />);await user.click(screen.getByRole("button",{name:"Try newsletter preview"}));expect(screen.getByText("Enter a valid email address.")).toBeVisible();await user.type(screen.getByLabelText("Your email address"),"sample@example.com");await user.click(screen.getByRole("button",{name:"Try newsletter preview"}));expect(screen.getByRole("status")).toHaveTextContent("No email was saved or subscription created");expect(localStorage.length).toBe(0);});
