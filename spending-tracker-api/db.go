package main

import (
	"context"
	"log"
	"os"

	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

var client *mongo.Client
var collection *mongo.Collection
var ctx context.Context

func ConnectDB() {
	connectionString := os.Getenv("MONGODB_URI")
	if connectionString == "" {
		log.Fatal("You must set your 'MONGODB_URI' environmental variable. See\n\t https://www.mongodb.com/docs/drivers/go/current/usage-examples/#environment-variable")
	}

	var err error
	ctx = context.Background()
	client, err = mongo.Connect(ctx, options.Client().ApplyURI(connectionString))
	if err != nil {
		log.Fatal(err)
	}

	// Ping the primary
	if err := client.Ping(ctx, nil); err != nil {
		log.Fatal(err)
	}
	log.Println("Connected to MongoDB!")

	collection = client.Database("spending-tracker").Collection("spendings")
}

func getAllSpendings() []Spending {
	cursor, err := collection.Find(ctx, bson.M{})
	if err != nil {
		log.Println("Error getting all spendings:", err)
		return []Spending{}
	}
	defer cursor.Close(ctx)

	var spendings []Spending
	if err = cursor.All(ctx, &spendings); err != nil {
		log.Println("Error decoding spendings:", err)
	}

	return spendings
}

func addSpending(s Spending) Spending {
	s.ID = primitive.NewObjectID()
	_, err := collection.InsertOne(ctx, s)
	if err != nil {
		log.Println("Error adding spending:", err)
	}
	return s
}

func deleteSpending(id string) bool {
	objID, err := primitive.ObjectIDFromHex(id)
	if err != nil {
		log.Println("Invalid ID for deletion:", err)
		return false
	}

	res, err := collection.DeleteOne(ctx, bson.M{"_id": objID})
	if err != nil {
		log.Println("Error deleting spending:", err)
		return false
	}

	return res.DeletedCount > 0
}