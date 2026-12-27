import prisma from "../src/config/prisma.js";

async function main() {
    const colleges = await prisma.college.findMany();

    const categories = await prisma.category.findMany({
        orderBy: {
            name: "asc"
        }
    });

    console.log("\nCOLLEGES:");

    console.table(
        colleges.map((college) => ({
            name: college.name,
            code: college.code
        }))
    );

    console.log("\nCATEGORIES:");

    console.table(
        categories.map((category) => ({
            name: category.name,
            slug: category.slug
        }))
    );
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });