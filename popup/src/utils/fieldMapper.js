export function matchField(field) {
  const label =
    field.getAttribute("aria-label") ||
    field.placeholder ||
    field.name ||
    field.id ||
    "";

  const text = label.toLowerCase();

  if (text.includes("email")) return "email";
  if (text.includes("name")) return "name";
  if (text.includes("phone")) return "phone";
  if (text.includes("address")) return "address";

  return null;
}
