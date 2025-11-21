<?php
// Database configuration
$servername = "localhost";       
$username = "webuser";           
$password = "WebUser@1234";      
$dbname = "web_form_db";         

// Create a connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check the connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Optional: set character set to UTF-8
$conn->set_charset("utf8mb4");
?>
