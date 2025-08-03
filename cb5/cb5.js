const response = {
  data: {
    id: 1,
    title: "Destructuring in JavaScript",
    author: {
      name: "Dev",
      email: "Dev@gmail.com",
    },
  },
};

const {
  data: {
    title,
    author,
    author: { name, email },
  },
} = response;

console.log(`Title: ${title}`);
console.log(`Author: ${author}`);
console.log(`AuthorName: ${name}`);
console.log(`AuthorEmail: ${email}`);
