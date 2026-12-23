import { sql } from "drizzle-orm";
import { db } from "@/db";
import { stores } from "@/db/schema";

/**
 * Keep the public store directions synchronized with the owner's current
 * Google Maps locations. Existing inventory/store IDs are preserved.
 */
export async function ensureDefaultStores() {
  await db
    .insert(stores)
    .values([
      {
        key: "attari-bal-1",
        name: "Attari Bal 1",
        shortName: "ATTARI BAL 1",
        address: "Mohammédia, Morocco",
        mapsUrl: "https://maps.app.goo.gl/tEzMNy3VtzHqCfdv7",
        hours: {
          lundi: "12:00–22:00",
          mardi: "12:00–22:00",
          mercredi: "12:00–22:00",
          jeudi: "12:00–22:00",
          vendredi: "15:00–22:00",
          samedi: "12:00–22:00",
          dimanche: "12:00–22:00",
        },
        sortOrder: 1,
      },
      {
        key: "attari-bal-2",
        name: "Attari Bal 2",
        shortName: "ATTARI BAL 2",
        address: "Mohammédia, Morocco",
        mapsUrl: "https://maps.app.goo.gl/RTRXuTduhetRxAw57",
        hours: {
          lundi: "00:00–23:00",
          mardi: "00:00–23:00",
          mercredi: "00:00–23:00",
          jeudi: "00:00–23:00",
          vendredi: "03:30–23:00",
          samedi: "00:00–23:00",
          dimanche: "00:00–23:30",
        },
        sortOrder: 2,
      },
    ])
    .onConflictDoUpdate({
      target: stores.key,
      set: {
        address: sql`excluded.address`,
        mapsUrl: sql`excluded.maps_url`,
      },
    });
}
