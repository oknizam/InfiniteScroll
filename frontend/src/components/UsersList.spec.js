import { render, screen } from "@testing-library/react";
import UserList from "./UsersList";

test("user list infinte scroll", () => {
  render(<UserList />);
  const textEle = screen.getByText("User List");
  expect(textEle).toHaveTextContent("User List");

});