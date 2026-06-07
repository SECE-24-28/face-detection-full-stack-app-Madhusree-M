import "dotenv/config";
import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { typeDefs } from "./typeDefs.js";
import { authResolvers } from "./auth.js";
import { verifyToken } from "./jwt.js";

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

const server = new ApolloServer({
  typeDefs,
  resolvers: authResolvers,
});

await server.start();

app.use(
  "/graphql",
  expressMiddleware(server, {
    context: async ({ req }) => {
      const authHeader = req.headers.authorization || "";
      const token = authHeader.replace("Bearer ", "").trim();
      const userId = verifyToken(token);
      return { userId };
    },
  })
);

app.get("/", (_req, res) => {
  res.send("GraphQL server is running. Use /graphql for requests.");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/graphql`);
});
