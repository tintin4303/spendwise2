package main

import "go.mongodb.org/mongo-driver/bson/primitive"

type Spending struct {
	ID          primitive.ObjectID `json:"id" bson:"_id,omitempty"`
	Date        string             `json:"date" bson:"date"`
	Description string             `json:"description" bson:"description"`
	Category    string             `json:"category" bson:"category"`
	Amount      float64            `json:"amount" bson:"amount"`
}
