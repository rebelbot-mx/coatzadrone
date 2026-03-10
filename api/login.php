<?php
// Required headers
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once './config/database.php';
include_once './models/User.php';
include_once './controllers/AuthController.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);
$authController = new AuthController($db, $user);

// Get posted data
$data = json_decode(file_get_contents("php://input"));

if (!empty($data->email) && !empty($data->password)) {
    $authController->login($data->email, $data->password);
}
else {
    http_response_code(400);
    echo json_encode(array("message" => "Incomplete data. Need email and password."));
}
?>