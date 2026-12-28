// Experiment 4: Building a Basic GraphQL API
// Lab Manual - FSD Workshop-I (25VA351)

// Step 10: Start the program and import Express, buildSchema and graphqlHTTP
import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

// Step 8: Prepare sample student records containing id, name, age and branch
const students = [
    { id: '1', name: 'Aarav', age: 20, branch: 'CSE' },
    { id: '2', name: 'Diya', age: 21, branch: 'IT' }
];

// Step 7: Define a GraphQL schema with a Student object type
// Step 6: Define a Query type with students and student(id)
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        age: Int!
        branch: String!
    }

    type Query {
        students: [Student!]!
        student(id: ID!): Student
    }
`);

// Step 5: Create resolver functions that return the required data from the sample records
const root = {
    students: () => students,
    student: ({ id }) => students.find((s) => s.id === id)
};

// Step 9: Create an Express application
const app = express();

// Step 4: Attach the GraphQL middleware to the /graphql route and enable GraphiQL
app.use(
    '/graphql',
    graphqlHTTP({
        schema: schema,
        rootValue: root,
        graphiql: true
    })
);

// Step 3: Start the server on the selected port
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
