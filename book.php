<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['name']) && !empty($data['email']) && !empty($data['phone']) && !empty($data['booking_date']) && !empty($data['booking_time']) && !empty($data['guests'])) {
    
    $name = $conn->real_escape_string($data['name']);
    $email = $conn->real_escape_string($data['email']);
    $phone = $conn->real_escape_string($data['phone']);
    $booking_date = $conn->real_escape_string($data['booking_date']);
    $booking_time = $conn->real_escape_string($data['booking_time']);
    $guests = (int)$data['guests'];

    $sql = "INSERT INTO bookings (name, email, phone, booking_date, booking_time, guests) 
            VALUES ('$name', '$email', '$phone', '$booking_date', '$booking_time', $guests)";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Booking confirmed successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error: " . $conn->error]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Incomplete form data"]);
}

$conn->close();
?>
