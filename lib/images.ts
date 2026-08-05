/**
 * Central image registry.
 *
 * Every photograph used across the site is referenced from here so the whole
 * library can be swapped for client-owned assets by editing a single file.
 * Replace a value with `/images/your-file.jpg` (placed in `public/images`) and
 * nothing else needs to change.
 */

function photo(id: string, width = 1600) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: photo("photo-1604328698692-f76ea9498e76"),
  benefits: photo("photo-1521737604893-d14cc237f11d", 1200),
  privateOffice: photo("photo-1497215728101-856f4ea42174", 900),
  meetingRoom: photo("photo-1497366811353-6870744d04b2", 900),
  loungeWide: photo("photo-1600508774634-4e11d34730e2", 1200),
  deskPods: photo("photo-1556761175-b413da4baf72", 1200),
  phoneBooth: photo("photo-1541746972996-4e0b0f43e02a", 900),
  cafe: photo("photo-1554118811-1e0d58224f24", 900),
  eventSpace: photo("photo-1515169067868-5387ec356754", 1200),
  skyLounge: photo("photo-1497366858526-0766cadbe8fa", 1200),
  reception: photo("photo-1497366754035-f200968a6e72", 1200),
  boardroom: photo("photo-1431540015161-0bf868a2d407", 1200),
  library: photo("photo-1567521464027-f127ff144326", 1200),
  buildingExterior: photo("photo-1554435493-93422e8220c8", 1600),
  collaboration: photo("photo-1522071820081-009f0129c71c", 1200),
  workshop: photo("photo-1552664730-d307ca884978", 1200),
  studio: photo("photo-1531973576160-7125cd663d86", 1200),
  eventHall: photo("photo-1511578314322-379afb476865", 1200),
  celebrate: photo("photo-1600880292203-757bb62b4baf", 1200),

  avatars: {
    jennifer: photo("photo-1494790108377-be9c29b29330", 320),
    marcus: photo("photo-1507003211169-0a1dd7228f2d", 320),
    amelia: photo("photo-1438761681033-6461ffad8d80", 320),
    daniel: photo("photo-1500648767791-00dcc994a43e", 320),
    priya: photo("photo-1534528741775-53994a69daeb", 320),
    tom: photo("photo-1472099645785-5658abf4ff4e", 320),
  },

  team: {
    elena: photo("photo-1573497019940-1c28c88b4f3e", 700),
    samuel: photo("photo-1519085360753-af0119f7cbe7", 700),
    hana: photo("photo-1580489944761-15a19d654956", 700),
    owen: photo("photo-1560250097-0b93528c311a", 700),
  },
} as const;
