import { businesses } from "@/data/businesses";
import { validateBusinesses } from "@/lib/directory";

// Replace this function with a database query when an admin dashboard is introduced.
export async function getBusinesses() {
  return validateBusinesses(businesses);
}

