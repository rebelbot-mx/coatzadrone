<?php
require_vendor();
use \Firebase\JWT\JWT;

function require_vendor() {
    $vendorPath = __DIR__ . '/../vendor/autoload.php';
    if(file_exists($vendorPath)) {
        require_once $vendorPath;
    }
}

class AuthController {
    private $db;
    private $user;
    // VERY IMPORTANT: In production, change this to a complex secure string and store it in env vars
    private $secret_key = "coatzadrone_super_secret_jwt_key_2026"; 

    public function __construct($db, $user) {
        $this->db = $db;
        $this->user = $user;
    }

    public function login($email, $password) {
        $this->user->email = $email;
        $email_exists = $this->user->emailExists();

        if ($email_exists && password_verify($password, $this->user->password)) {
            $token = array(
               "iss" => "coatzadrone.com",
               "aud" => "coatzadrone.com",
               "iat" => time(),
               "exp" => time() + (60 * 60 * 8), // Token valid for 8 hours
               "data" => array(
                   "id" => $this->user->id,
                   "name" => $this->user->name,
                   "email" => $this->user->email,
                   "role" => $this->user->role
               )
            );

            http_response_code(200);
            $jwt = JWT::encode($token, $this->secret_key, 'HS256');
            echo json_encode(array(
                "message" => "Login successful.",
                "jwt" => $jwt,
                "user" => $token['data']
            ));
        } else {
            http_response_code(401);
            echo json_encode(array("message" => "Login failed. Invalid email or password."));
        }
    }
}
?>
