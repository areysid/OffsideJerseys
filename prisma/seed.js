// prisma/seed.js
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear old data
  await prisma.product.deleteMany()
  await prisma.team.deleteMany()

  // Dummy teams
  const teams = [
    {
      name: "Manchester United",
      slug: "manchester-united",
      founded: 1878,
      stadium: "Old Trafford",
      trophies: "68+",
      logoUrl: "/Teams/united1.png",
      heroImage: "test.jpg",
      description: "This is man united!",
      products: {
        create: [
          {
            name: "Home Jersey 23/24",
            price: 89.99,
            category: "Jersey",
            imageUrl: "/images/img1.jpg",
          },
          {
            name: "Away Jersey 23/24",
            price: 84.99,
            category: "Jersey",
            imageUrl: "/images/img2.jpg",
          },
        ],
      },
    },
    {
      name: "Real Madrid",
      slug: "real-madrid",
      founded: 1902,
      stadium: "Santiago Bernabéu",
      trophies: "90+",
      logoUrl: "/Teams/united.png",
      heroImage: "/test.jpg",
      products: {
        create: [
          {
            name: "Home Jersey 23/24",
            price: 95.0,
            category: "Jersey",
            imageUrl: "/Products/madrid-home.jpg",
          },
          {
            name: "Scarf",
            price: 25.0,
            category: "Accessory",
            imageUrl: "/Products/madrid-scarf.jpg",
          },
        ],
      },
    },
    {
      name: "Barcelona",
      slug: "barcelona",
      founded: 1899,
      stadium: "Spotify Camp Nou",
      trophies: "75+",
      logoUrl: "/Teams/barca.png",
      heroImage: "/Teams/barca-hero.jpg",
      products: {
        create: [
          {
            name: "Home Jersey 23/24",
            price: 90.0,
            category: "Jersey",
            imageUrl: "/Products/barca-home.jpg",
          },
          {
            name: "Training Jacket",
            price: 120.0,
            category: "Training",
            imageUrl: "/Products/barca-jacket.jpg",
          },
        ],
      },
    },
  ]

  for (const team of teams) {
    await prisma.team.create({ data: team })
  }

  console.log("✅ Database seeded!")
}

main()
  .catch((e) => {
    console.error(e)
    console.log(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
