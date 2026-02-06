package main

import (
	"github.com/gin-gonic/gin" // Import the Gin framework
	"net/http"                 // Import the standard HTTP package for status codes
)

func main() {
	// Create a new Gin router with default middleware (logger and recovery)
	router := gin.Default()

	// Define a route for the root URL ("/")
	// When a GET request comes to "/", the provided handler function will be executed.
	router.GET("/", func(c *gin.Context) {
		// Respond with a 200 OK status and a plain text message.
		c.String(http.StatusOK, "Hello, World!")
	})

	// Start the server and listen on port 8080.
	// This will block until the server is stopped.
	router.Run(":8080")
}
