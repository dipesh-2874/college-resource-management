
import prisma from "../src/config/prisma.js";

const colleges = [
    {
        name: "Jalpaiguri Government Engineering College",
        code: "JGEC"
    }
];

const categories = [
    {
        name: "Books",
        slug: "books",
        description: "Academic books and textbooks"
    },
    {
        name: "Electronics",
        slug: "electronics",
        description: "Electronic devices and accessories"
    },
    {
        name: "Lab Equipment",
        slug: "lab-equipment",
        description: "Scientific and laboratory equipment"
    },
    {
        name: "Stationery",
        slug: "stationery",
        description: "Pens, notebooks and other stationery"
    },
    {
        name: "Sports Equipment",
        slug: "sports-equipment",
        description: "Sports gear and equipment"
    },
    {
        name: "Others",
        slug: "others",
        description: "Other useful college resources"
    }
];

async function main() {
    console.log("Starting database seeding...");

    // Seed colleges
    for (const college of colleges) {
        await prisma.college.upsert({
            where: {
                code: college.code
            },
            update: {
                name: college.name
            },
            create: college
        });
    }

    console.log("Colleges seeded successfully.");

    // Seed categories
    for (const category of categories) {
        await prisma.category.upsert({
            where: {
                slug: category.slug
            },
            update: {
                name: category.name,
                description: category.description
            },
            create: category
        });
    }

    console.log("Categories seeded successfully.");
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
