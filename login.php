<?php
include "config.php";
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM users WHERE email='$email'";
    $result = $conn->query($sql);
    
    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        if (password_verify($password, $row['password'])) {
            $_SESSION['user'] = $row['username'];
            // Redirect ke index.html setelah login sukses
            header("Location: index.html");
            exit(); // Jangan lupa untuk exit setelah header untuk menghentikan eksekusi lebih lanjut
        } else {
            echo "Password salah!";
        }
    } else {
        echo "Email tidak terdaftar!";
    }
}
?>
