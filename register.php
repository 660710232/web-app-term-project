<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST["regusername"];
    $password = $_POST["regpassword"];
    $name = $_POST["regname"];
    $lastname = $_POST["reglastname"];

    // ข้อมูลการเชื่อมต่อฐานข้อมูล (แทนที่ด้วยข้อมูลของคุณ)
    $host = "sql313.infinityfree.com";
    $db_username = "if0_38499907";
    $db_password = "0909318896";
    $database = "if0_38499907_db_ten";

    $conn = new mysqli($host, $db_username, $db_password, $database);

    // ตรวจสอบการเชื่อมต่อ
    if ($conn->connect_error) {
        echo json_encode(["success" => false, "message" => "Connection failed: " . $conn->connect_error]);
        exit;
    }

    // ตรวจสอบ username ซ้ำ
    $stmt = $conn->prepare("SELECT username FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();
    if ($stmt->num_rows > 0) {
        echo json_encode(["success" => false, "message" => "Username already exists."]);
        $stmt->close();
        $conn->close();
        exit;
    }
    $stmt->close();

    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // เตรียม SQL statement
    $stmt = $conn->prepare("INSERT INTO users (username, password, name, lastname) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $username, $hashedPassword, $name, $lastname);

    // execute query
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Register successful!"]);
    } else {
        echo json_encode(["success" => false, "message" => "Error: " . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
}
?>