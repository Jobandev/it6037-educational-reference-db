const path = require("path");

const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const connectDB = require("../config/db");
const Article = require("../models/Article");
const ArticleType = require("../models/ArticleType");
const Category = require("../models/Category");
const User = require("../models/User");

const seedUserEmails = [
  "student@example.com",
  "tutor@example.com",
  "admin@example.com",
];

const users = [
  {
    name: "Student User",
    email: "student@example.com",
    password: "Password123",
    role: "student",
  },
  {
    name: "Tutor User",
    email: "tutor@example.com",
    password: "Password123",
    role: "tutor",
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "Password123",
    role: "admin",
  },
];

const categories = [
  {
    name: "Art",
    description: "Reference materials about artists, paintings, objects, and art history.",
  },
  {
    name: "Mathematics",
    description: "Reference materials about theorems, algorithms, concepts, and mathematicians.",
  },
  {
    name: "Technology",
    description: "Reference materials about programming languages, computing concepts, and technology pioneers.",
  },
];

const articleTypes = [
  { name: "Biography", description: "Articles about important people." },
  { name: "Painting", description: "Articles about major paintings and artworks." },
  { name: "Theorem", description: "Articles about mathematical theorems." },
  { name: "Algorithm", description: "Articles about algorithms and problem-solving methods." },
  { name: "Programming Language", description: "Articles about programming languages." },
  { name: "Concept", description: "Articles about important educational concepts." },
  { name: "Event", description: "Articles about important historical events." },
  { name: "Object", description: "Articles about significant objects and artifacts." },
];

const createArticleData = (categoryMap, typeMap, adminId) => [
  {
    title: "Claude Monet",
    about: "Claude Monet was a French painter and a founder of Impressionism, known for studying light and colour in outdoor scenes.",
    category: categoryMap.Art,
    type: typeMap.Biography,
    metadata: {
      born: "1840",
      died: "1926",
      nationality: "French",
      knownFor: "Impressionist painter",
      notableWork: "Water Lilies",
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Mona Lisa",
    about: "Mona Lisa is a famous portrait painting by Leonardo da Vinci, recognised for its composition and subtle expression.",
    category: categoryMap.Art,
    type: typeMap.Painting,
    metadata: {
      year: "1503-1506",
      medium: "Oil on poplar panel",
      dimensions: "77 cm x 53 cm",
      location: "Louvre Museum",
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "The Starry Night",
    about: "The Starry Night is an expressive painting by Vincent van Gogh showing a swirling night sky over a village.",
    category: categoryMap.Art,
    type: typeMap.Painting,
    metadata: {
      year: "1889",
      medium: "Oil on canvas",
      dimensions: "73.7 cm x 92.1 cm",
      location: "Museum of Modern Art",
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Renaissance Art",
    about: "Renaissance Art refers to European art from the 14th to 17th centuries that renewed interest in realism, perspective, and classical ideas.",
    category: categoryMap.Art,
    type: typeMap.Concept,
    metadata: {
      year: "14th-17th century",
      knownFor: "Realism, perspective, classical influence",
      relatedPeople: ["Leonardo da Vinci", "Michelangelo", "Raphael"],
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Pythagorean Theorem",
    about: "The Pythagorean Theorem explains the relationship between the sides of a right-angled triangle.",
    category: categoryMap.Mathematics,
    type: typeMap.Theorem,
    metadata: {
      year: "Ancient period",
      knownFor: "a squared plus b squared equals c squared",
      relatedPeople: ["Pythagoras"],
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Euclid",
    about: "Euclid was an ancient Greek mathematician whose work Elements became one of the most influential books in mathematics.",
    category: categoryMap.Mathematics,
    type: typeMap.Biography,
    metadata: {
      born: "c. 325 BCE",
      died: "c. 265 BCE",
      nationality: "Greek",
      knownFor: "Geometry",
      notableWork: "Elements",
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Binary Search",
    about: "Binary search is an efficient algorithm for finding an item in a sorted list by repeatedly dividing the search range in half.",
    category: categoryMap.Mathematics,
    type: typeMap.Algorithm,
    metadata: {
      year: "1946",
      knownFor: "Efficient searching in sorted data",
      relatedPeople: ["John Mauchly"],
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Prime Numbers",
    about: "Prime numbers are whole numbers greater than one that have exactly two factors: one and themselves.",
    category: categoryMap.Mathematics,
    type: typeMap.Concept,
    metadata: {
      year: "Ancient period",
      knownFor: "Foundational concept in number theory",
      relatedPeople: ["Euclid", "Eratosthenes"],
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Java",
    about: "Java is a general-purpose programming language designed for portability across platforms.",
    category: categoryMap.Technology,
    type: typeMap["Programming Language"],
    metadata: {
      designedBy: "James Gosling",
      developer: "Sun Microsystems",
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Ada Lovelace",
    about: "Ada Lovelace was an English mathematician often recognised for writing early notes about computer programming.",
    category: categoryMap.Technology,
    type: typeMap.Biography,
    metadata: {
      born: "1815",
      died: "1852",
      nationality: "English",
      knownFor: "Early computer programming ideas",
      notableWork: "Notes on the Analytical Engine",
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "World Wide Web",
    about: "The World Wide Web is an information system that allows documents and resources to be accessed through web browsers.",
    category: categoryMap.Technology,
    type: typeMap.Concept,
    metadata: {
      year: "1989",
      knownFor: "Linked hypertext documents on the internet",
      relatedPeople: ["Tim Berners-Lee"],
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
  {
    title: "Sorting Algorithm",
    about: "A sorting algorithm arranges data into a defined order, commonly alphabetical or numerical.",
    category: categoryMap.Technology,
    type: typeMap.Algorithm,
    metadata: {
      year: "20th century",
      knownFor: "Ordering data for easier searching and analysis",
      relatedPeople: ["Tony Hoare", "John von Neumann", "Donald Knuth"],
    },
    createdBy: adminId,
    updatedBy: adminId,
  },
];

const buildIdMap = (documents) => {
  return documents.reduce((map, document) => {
    map[document.name] = document._id;
    return map;
  }, {});
};

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log("connected");

    await Article.deleteMany({});
    await Category.deleteMany({});
    await ArticleType.deleteMany({});
    await User.deleteMany({ email: { $in: seedUserEmails } });

    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log("users created");

    const adminUser = createdUsers.find((user) => user.role === "admin");
    const createdCategories = await Category.insertMany(categories);
    console.log("categories created");

    const createdArticleTypes = await ArticleType.insertMany(articleTypes);
    console.log("article types created");

    const categoryMap = buildIdMap(createdCategories);
    const typeMap = buildIdMap(createdArticleTypes);
    const articles = createArticleData(categoryMap, typeMap, adminUser._id);

    await Article.insertMany(articles);
    console.log("articles created");

    console.log("seed complete");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
