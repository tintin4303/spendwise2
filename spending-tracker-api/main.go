package main

import (
	"log"
	"net/http"
	"os" // Added this import

	"github.com/joho/godotenv"
)

func main() {
	// Load .env file
	err := godotenv.Load()
	if err != nil {
		log.Println("No .env file found, using environment variables")
	}

	// Connect to MongoDB
	ConnectDB()
	defer func() {
		if err := client.Disconnect(ctx); err != nil {
			log.Fatalf("Error disconnecting from MongoDB: %v", err)
		}
	}()

	http.HandleFunc("/spendings", func(w http.ResponseWriter, r *http.Request) {
		enableCORS(w)
		if r.Method == "GET" {
			getSpendingHandler(w, r)
		} else if r.Method == "POST" {
			createSpendingHandler(w, r)
		} else if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
		} else {
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		}
	})

	http.HandleFunc("/spendings/delete", func(w http.ResponseWriter, r *http.Request) {
		enableCORS(w)
		if r.Method == "DELETE" {
			deleteSpendingHandler(w, r)
		} else if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
		} else {
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		}
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080" // Default to 8080 for local development
	}
	log.Printf("Server running on http://localhost:%s", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}