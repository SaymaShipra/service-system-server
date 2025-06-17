// const express = require("express");
// const cors = require("cors");
// const app = express();
// const port = process.env.PORT || 3000;
// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
// require("dotenv").config();

// // middleware
// app.use(cors());
// app.use(express.json());

// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.i1l8wpv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// });

// async function run() {
//   try {
//     // await client.connect();

//     const servicesCollection = client
//       .db("serviceSystem")
//       .collection("services");
//     const reviewsCollection = client.db("serviceSystem").collection("reviews");

//     // Get all services
//     app.get("/services", async (req, res) => {
//       try {
//         const result = await servicesCollection.find().toArray();
//         res.send(result);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to get services" });
//       }
//     });

//     // Create new service
//     app.post("/services", async (req, res) => {
//       try {
//         const newService = req.body;
//         if (!newService.userEmail) {
//           return res.status(400).send({ error: "userEmail is required" });
//         }
//         if (!newService.likes) newService.likes = 0;

//         const result = await servicesCollection.insertOne(newService);
//         res.send(result);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to create service" });
//       }
//     });

//     // Get service by ID
//     app.get("/services/:id", async (req, res) => {
//       try {
//         const id = req.params.id;
//         const query = { _id: new ObjectId(id) };
//         const result = await servicesCollection.findOne(query);
//         if (!result) {
//           return res.status(404).send({ error: "Service not found" });
//         }
//         res.send(result);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to get service" });
//       }
//     });

//     // Delete service
//     app.delete("/services/:id", async (req, res) => {
//       try {
//         const id = req.params.id;
//         const query = { _id: new ObjectId(id) };
//         const result = await servicesCollection.deleteOne(query);
//         if (result.deletedCount === 0) {
//           return res.status(404).send({ error: "Service not found" });
//         }
//         res.send(result);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to delete service" });
//       }
//     });

//     // Get user-specific services
//     app.get("/myServices", async (req, res) => {
//       try {
//         const userEmail = req.query.userEmail;
//         const query = userEmail ? { userEmail } : {};
//         const services = await servicesCollection.find(query).toArray();
//         res.send(services);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to get user services" });
//       }
//     });

//     // Update service
//     app.put("/services/:id", async (req, res) => {
//       try {
//         const id = req.params.id;
//         const updatedService = req.body;

//         const filter = { _id: new ObjectId(id) };
//         const updateDoc = {
//           $set: { ...updatedService },
//         };

//         const result = await servicesCollection.updateOne(filter, updateDoc);
//         if (result.matchedCount === 0) {
//           return res.status(404).send({ error: "Service not found" });
//         }
//         res.send(result);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to update service" });
//       }
//     });

//     // Add or update review
//     app.post("/reviews", async (req, res) => {
//       try {
//         const { serviceId, name, avatar, rating, comment, date } = req.body;

//         const filter = { serviceId, name };
//         const updateDoc = {
//           $set: { avatar },
//           $push: {
//             reviews: {
//               rating,
//               comment,
//               date,
//             },
//           },
//         };
//         const options = { upsert: true };

//         const result = await reviewsCollection.updateOne(
//           filter,
//           updateDoc,
//           options
//         );
//         res.send(result);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to submit review" });
//       }
//     });

//     // Get top services with average rating calculated correctly
//     app.get("/topServices", async (req, res) => {
//       try {
//         const services = await servicesCollection.find().toArray();

//         const serviceRatings = await Promise.all(
//           services.map(async (service) => {
//             // Get all review docs for the service
//             const reviewsDocs = await reviewsCollection
//               .find({ serviceId: service._id.toString() })
//               .toArray();

//             // Flatten all individual reviews inside those documents
//             const allReviews = reviewsDocs.flatMap((doc) => doc.reviews || []);

//             // Calculate average rating
//             const avgRating =
//               allReviews.reduce((sum, r) => sum + (r.rating || 0), 0) /
//               (allReviews.length || 1);

//             return { ...service, rating: avgRating || 0 };
//           })
//         );

//         const topRated = serviceRatings
//           .sort((a, b) => b.rating - a.rating)
//           .slice(0, 6);

//         res.send(topRated);
//       } catch (error) {
//         console.error(error);
//         res.status(500).send({ error: "Failed to get top services" });
//       }
//     });

//     // Get all reviews for a service
//     app.get("/reviews/:serviceId", async (req, res) => {
//       try {
//         const serviceId = req.params.serviceId;
//         const query = { serviceId };
//         const reviews = await reviewsCollection.find(query).toArray();
//         res.send(reviews);
//       } catch (error) {
//         res.status(500).send({ error: "Failed to get reviews" });
//       }
//     });

//     // MongoDB connection test
//     // await client.db("admin").command({ ping: 1 });
//     console.log("✅ Connected to MongoDB!");
//   } catch (error) {
//     console.error("❌ MongoDB connection error:", error);
//   }
// }

// run().catch(console.dir);

// // Root route
// app.get("/", (req, res) => {
//   res.send("🚀 Service review system is running!");
// });

// // Server start
// app.listen(port, () => {
//   console.log(`Server listening on port ${port}`);
// });

const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require("dotenv").config();

// middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.i1l8wpv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // await client.connect();

    const servicesCollection = client
      .db("serviceSystem")
      .collection("services");
    const reviewsCollection = client.db("serviceSystem").collection("reviews");
    const usersCollection = client.db("serviceSystem").collection("users");

    // Get all services
    app.get("/services", async (req, res) => {
      try {
        const result = await servicesCollection.find().toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to get services" });
      }
    });

    // Create new service
    app.post("/services", async (req, res) => {
      try {
        const newService = req.body;
        if (!newService.userEmail) {
          return res.status(400).send({ error: "userEmail is required" });
        }
        if (!newService.likes) newService.likes = 0;

        const result = await servicesCollection.insertOne(newService);
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to create service" });
      }
    });

    // Get service by ID
    app.get("/services/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await servicesCollection.findOne(query);
        if (!result) {
          return res.status(404).send({ error: "Service not found" });
        }
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to get service" });
      }
    });

    // Delete service
    app.delete("/services/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await servicesCollection.deleteOne(query);
        if (result.deletedCount === 0) {
          return res.status(404).send({ error: "Service not found" });
        }
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to delete service" });
      }
    });

    // Get user-specific services
    app.get("/myServices", async (req, res) => {
      try {
        const userEmail = req.query.userEmail;
        const query = userEmail ? { userEmail } : {};
        const services = await servicesCollection.find(query).toArray();
        res.send(services);
      } catch (error) {
        res.status(500).send({ error: "Failed to get user services" });
      }
    });

    // Update service
    app.put("/services/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const updatedService = req.body;

        const filter = { _id: new ObjectId(id) };
        const updateDoc = {
          $set: { ...updatedService },
        };

        const result = await servicesCollection.updateOne(filter, updateDoc);
        if (result.matchedCount === 0) {
          return res.status(404).send({ error: "Service not found" });
        }
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to update service" });
      }
    });

    // Add or update review
    app.post("/reviews", async (req, res) => {
      try {
        const { serviceId, name, avatar, rating, comment, date } = req.body;

        const filter = { serviceId, name };
        const updateDoc = {
          $set: { avatar },
          $push: {
            reviews: {
              rating,
              comment,
              date,
            },
          },
        };
        const options = { upsert: true };

        const result = await reviewsCollection.updateOne(
          filter,
          updateDoc,
          options
        );
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to submit review" });
      }
    });
    // Get user-specific reviews
    app.get("/myReviews", async (req, res) => {
      try {
        const userEmail = req.query.userEmail;
        const query = userEmail ? { userEmail } : {};
        const reviews = await reviewsCollection.find(query).toArray();
        res.send(reviews);
      } catch (error) {
        res.status(500).send({ error: "Failed to get user services" });
      }
    });

    // Get top services with average rating calculated correctly
    app.get("/topServices", async (req, res) => {
      try {
        const services = await servicesCollection.find().toArray();

        const serviceRatings = await Promise.all(
          services.map(async (service) => {
            // Get all review docs for the service
            const reviewsDocs = await reviewsCollection
              .find({ serviceId: service._id.toString() })
              .toArray();

            // Flatten all individual reviews inside those documents
            const allReviews = reviewsDocs.flatMap((doc) => doc.reviews || []);

            // Calculate average rating
            const avgRating =
              allReviews.reduce((sum, r) => sum + (r.rating || 0), 0) /
              (allReviews.length || 1);

            return { ...service, rating: avgRating || 0 };
          })
        );

        const topRated = serviceRatings
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 6);

        res.send(topRated);
      } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Failed to get top services" });
      }
    });

    // Get all reviews for a service
    app.get("/reviews/:serviceId", async (req, res) => {
      try {
        const serviceId = req.params.serviceId;
        const query = { serviceId };
        const reviews = await reviewsCollection.find(query).toArray();
        res.send(reviews);
      } catch (error) {
        res.status(500).send({ error: "Failed to get reviews" });
      }
    });

    // User related APIs
    app.get("/users", async (req, res) => {
      const result = await usersCollection.find().toArray();
      res.send(result);
    });

    app.post("/users", async (req, res) => {
      const userProfile = req.body;
      console.log(userProfile);
      const result = await usersCollection.insertOne(userProfile);
      res.send(result);
    });

    app.patch("/users", async (req, res) => {
      const { email, lastSignInTime } = req.body;
      const filter = { email: email };
      const updatedDoc = {
        $set: {
          lastSignInTime: lastSignInTime,
        },
      };

      const result = await usersCollection.updateOne(filter, updatedDoc);
      res.send(result);
    });

    app.delete("/users/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await usersCollection.deleteOne(query);
      res.send(result);
    });

    // MongoDB connection test
    // await client.db("admin").command({ ping: 1 });
    console.log("✅ Connected to MongoDB!");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
}

run().catch(console.dir);

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Service review system is running!");
});

// Server start
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
