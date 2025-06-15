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

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const servicesCollection = client
      .db("serviceSystem")
      .collection("services");

    // services api

    app.get("/services", async (req, res) => {
      const cursor = servicesCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });
    //
    app.post("/services", async (req, res) => {
      const newService = req.body;
      if (!newService.likes) newService.likes = 0;

      if (!newService.userEmail) {
        return res.status(400).send({ error: "userEmail is required" });
      }

      const result = await servicesCollection.insertOne(newService);
      res.send(result);
    });

    //
    app.get("/services/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await servicesCollection.findOne(query);
      res.send(result);
    });
    // delete
    app.delete("/services/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await servicesCollection.deleteOne(query);
      res.send(result);
    });

    //
    app.get("/myServices", async (req, res) => {
      const userEmail = req.query.userEmail; // match this with frontend query param
      const query = userEmail ? { userEmail } : {};
      const services = await servicesCollection.find(query).toArray();
      res.send(services);
    });

    const reviewsCollection = client.db("serviceSystem").collection("reviews");
    // POST a review
    app.post("/reviews", async (req, res) => {
      const review = req.body;
      const result = await reviewsCollection.insertOne(review);
      res.send(result);
    });

    // GET reviews for a specific service
    app.get("/reviews/:serviceId", async (req, res) => {
      const serviceId = req.params.serviceId;
      const query = { serviceId };
      const reviews = await reviewsCollection.find(query).toArray();
      res.send(reviews);
    });
    //
    app.put("/services/:id", async (req, res) => {
      const id = req.params.id;
      const updatedService = req.body;

      const filter = { _id: new ObjectId(id) };
      const updateDoc = {
        $set: {
          ...updatedService,
        },
      };

      const result = await servicesCollection.updateOne(filter, updateDoc);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("service review system is cooking");
});

app.listen(port, () => {
  console.log(`service review system server in running on port ${port}`);
});
