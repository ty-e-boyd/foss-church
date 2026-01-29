import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const client = postgres(connectionString);
const db = drizzle(client, { schema });

async function seed() {
  console.log("Starting database seed...");

  // Create test organization
  const [org] = await db
    .insert(schema.organizations)
    .values({
      name: "Grace Community Church",
      slug: "grace-community",
      website: "https://gracecommunity.example.com",
      timezone: "America/Chicago",
    })
    .returning();

  console.log(`Created organization: ${org.name}`);

  // Create people with varied data
  const peopleData: schema.NewPerson[] = [
    {
      organizationId: org.id,
      firstName: "John",
      lastName: "Smith",
      email: "john.smith@example.com",
      phone: "555-0101",
      gender: "male",
      maritalStatus: "married",
      membershipStatus: "member",
      address: "123 Main St",
      city: "Springfield",
      state: "IL",
      zipCode: "62701",
      birthDate: "1975-03-15",
    },
    {
      organizationId: org.id,
      firstName: "Mary",
      lastName: "Smith",
      email: "mary.smith@example.com",
      phone: "555-0102",
      gender: "female",
      maritalStatus: "married",
      membershipStatus: "member",
      address: "123 Main St",
      city: "Springfield",
      state: "IL",
      zipCode: "62701",
      birthDate: "1978-07-22",
    },
    {
      organizationId: org.id,
      firstName: "Tommy",
      lastName: "Smith",
      gender: "male",
      maritalStatus: "single",
      membershipStatus: "member",
      address: "123 Main St",
      city: "Springfield",
      state: "IL",
      zipCode: "62701",
      birthDate: "2010-11-08",
    },
    {
      organizationId: org.id,
      firstName: "Robert",
      lastName: "Johnson",
      email: "robert.j@example.com",
      phone: "555-0201",
      gender: "male",
      maritalStatus: "married",
      membershipStatus: "member",
      address: "456 Oak Ave",
      city: "Springfield",
      state: "IL",
      zipCode: "62702",
      birthDate: "1968-01-30",
    },
    {
      organizationId: org.id,
      firstName: "Linda",
      lastName: "Johnson",
      email: "linda.j@example.com",
      phone: "555-0202",
      gender: "female",
      maritalStatus: "married",
      membershipStatus: "member",
      address: "456 Oak Ave",
      city: "Springfield",
      state: "IL",
      zipCode: "62702",
      birthDate: "1970-09-12",
    },
    {
      organizationId: org.id,
      firstName: "Sarah",
      lastName: "Williams",
      email: "sarah.w@example.com",
      phone: "555-0301",
      gender: "female",
      maritalStatus: "single",
      membershipStatus: "regular",
      address: "789 Elm St",
      city: "Springfield",
      state: "IL",
      zipCode: "62703",
      birthDate: "1992-05-18",
    },
    {
      organizationId: org.id,
      firstName: "Michael",
      lastName: "Davis",
      email: "mike.d@example.com",
      phone: "555-0401",
      gender: "male",
      maritalStatus: "divorced",
      membershipStatus: "member",
      address: "321 Pine Rd",
      city: "Springfield",
      state: "IL",
      zipCode: "62704",
      birthDate: "1985-12-03",
    },
    {
      organizationId: org.id,
      firstName: "Jennifer",
      lastName: "Brown",
      email: "jen.brown@example.com",
      gender: "female",
      maritalStatus: "widowed",
      membershipStatus: "member",
      address: "654 Cedar Ln",
      city: "Springfield",
      state: "IL",
      zipCode: "62705",
      birthDate: "1955-08-27",
    },
    {
      organizationId: org.id,
      firstName: "David",
      lastName: "Garcia",
      email: "david.g@example.com",
      phone: "555-0501",
      gender: "male",
      maritalStatus: "married",
      membershipStatus: "visitor",
      city: "Springfield",
      state: "IL",
      birthDate: "1990-04-10",
    },
    {
      organizationId: org.id,
      firstName: "Maria",
      lastName: "Garcia",
      email: "maria.g@example.com",
      phone: "555-0502",
      gender: "female",
      maritalStatus: "married",
      membershipStatus: "visitor",
      city: "Springfield",
      state: "IL",
      birthDate: "1991-06-25",
    },
    {
      organizationId: org.id,
      firstName: "James",
      lastName: "Wilson",
      email: "james.w@example.com",
      gender: "male",
      membershipStatus: "regular",
      notes: "Interested in joining the worship team",
    },
    {
      organizationId: org.id,
      firstName: "Emily",
      lastName: "Anderson",
      email: "emily.a@example.com",
      phone: "555-0601",
      gender: "female",
      maritalStatus: "single",
      membershipStatus: "member",
      birthDate: "1988-02-14",
    },
    {
      organizationId: org.id,
      firstName: "Daniel",
      lastName: "Martinez",
      gender: "male",
      membershipStatus: "visitor",
      notes: "First-time visitor on 2024-01-07",
    },
  ];

  const createdPeople = await db
    .insert(schema.people)
    .values(peopleData)
    .returning();

  console.log(`Created ${createdPeople.length} people`);

  // Create families
  const smithFamily = await db
    .insert(schema.families)
    .values({
      organizationId: org.id,
      name: "The Smith Family",
      address: "123 Main St",
      city: "Springfield",
      state: "IL",
      zipCode: "62701",
    })
    .returning();

  const johnsonFamily = await db
    .insert(schema.families)
    .values({
      organizationId: org.id,
      name: "The Johnson Family",
      address: "456 Oak Ave",
      city: "Springfield",
      state: "IL",
      zipCode: "62702",
    })
    .returning();

  const garciaFamily = await db
    .insert(schema.families)
    .values({
      organizationId: org.id,
      name: "The Garcia Family",
    })
    .returning();

  console.log("Created 3 families");

  // Link people to families
  const johnSmith = createdPeople.find(
    (p) => p.firstName === "John" && p.lastName === "Smith"
  )!;
  const marySmith = createdPeople.find(
    (p) => p.firstName === "Mary" && p.lastName === "Smith"
  )!;
  const tommySmith = createdPeople.find(
    (p) => p.firstName === "Tommy" && p.lastName === "Smith"
  )!;
  const robertJohnson = createdPeople.find(
    (p) => p.firstName === "Robert" && p.lastName === "Johnson"
  )!;
  const lindaJohnson = createdPeople.find(
    (p) => p.firstName === "Linda" && p.lastName === "Johnson"
  )!;
  const davidGarcia = createdPeople.find(
    (p) => p.firstName === "David" && p.lastName === "Garcia"
  )!;
  const mariaGarcia = createdPeople.find(
    (p) => p.firstName === "Maria" && p.lastName === "Garcia"
  )!;

  await db.insert(schema.familyMembers).values([
    { familyId: smithFamily[0].id, personId: johnSmith.id, role: "head" },
    { familyId: smithFamily[0].id, personId: marySmith.id, role: "spouse" },
    { familyId: smithFamily[0].id, personId: tommySmith.id, role: "child" },
    { familyId: johnsonFamily[0].id, personId: robertJohnson.id, role: "head" },
    {
      familyId: johnsonFamily[0].id,
      personId: lindaJohnson.id,
      role: "spouse",
    },
    { familyId: garciaFamily[0].id, personId: davidGarcia.id, role: "head" },
    { familyId: garciaFamily[0].id, personId: mariaGarcia.id, role: "spouse" },
  ]);

  console.log("Linked people to families");

  // Create groups
  const groups = await db
    .insert(schema.groups)
    .values([
      {
        organizationId: org.id,
        name: "Downtown Small Group",
        description:
          "Weekly Bible study and fellowship for adults in the downtown area",
        groupType: "small_group",
        meetingDay: "Wednesday",
        meetingTime: "7:00 PM",
        meetingLocation: "Smith Home - 123 Main St",
      },
      {
        organizationId: org.id,
        name: "Worship Team",
        description: "Musicians and vocalists leading Sunday worship",
        groupType: "ministry",
        meetingDay: "Thursday",
        meetingTime: "6:30 PM",
        meetingLocation: "Sanctuary",
      },
      {
        organizationId: org.id,
        name: "New Members Class",
        description:
          "Four-week introduction to church membership and beliefs",
        groupType: "class",
        meetingDay: "Sunday",
        meetingTime: "9:00 AM",
        meetingLocation: "Room 201",
      },
    ])
    .returning();

  console.log(`Created ${groups.length} groups`);

  // Add people to groups
  const smallGroup = groups.find((g) => g.name === "Downtown Small Group")!;
  const worshipTeam = groups.find((g) => g.name === "Worship Team")!;
  const newMembersClass = groups.find((g) => g.name === "New Members Class")!;

  const sarahWilliams = createdPeople.find(
    (p) => p.firstName === "Sarah" && p.lastName === "Williams"
  )!;
  const michaelDavis = createdPeople.find(
    (p) => p.firstName === "Michael" && p.lastName === "Davis"
  )!;
  const emilyAnderson = createdPeople.find(
    (p) => p.firstName === "Emily" && p.lastName === "Anderson"
  )!;

  await db.insert(schema.groupMembers).values([
    // Small group
    { groupId: smallGroup.id, personId: johnSmith.id, role: "leader" },
    { groupId: smallGroup.id, personId: marySmith.id, role: "co-leader" },
    { groupId: smallGroup.id, personId: sarahWilliams.id, role: "member" },
    { groupId: smallGroup.id, personId: michaelDavis.id, role: "member" },
    // Worship team
    { groupId: worshipTeam.id, personId: emilyAnderson.id, role: "leader" },
    { groupId: worshipTeam.id, personId: sarahWilliams.id, role: "member" },
    // New members class
    { groupId: newMembersClass.id, personId: robertJohnson.id, role: "leader" },
    { groupId: newMembersClass.id, personId: davidGarcia.id, role: "member" },
    { groupId: newMembersClass.id, personId: mariaGarcia.id, role: "member" },
  ]);

  console.log("Added people to groups");

  console.log("\nSeed completed successfully!");
  console.log(`
Summary:
- 1 organization: ${org.name} (slug: ${org.slug})
- ${createdPeople.length} people
- 3 families
- ${groups.length} groups
  `);

  await client.end();
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
