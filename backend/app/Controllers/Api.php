<?php namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\AuthUserModel;
use App\Models\TeacherModel;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class Api extends ResourceController
{
    // A secret key for JWT (In a real app, this should be hidden in your .env file)
    private $secretKey = 'my_super_secret_internship_key';

    // 1. Single POST API to push data to BOTH tables (Register)
    public function register()
    {
        $userModel = new AuthUserModel();
        $teacherModel = new TeacherModel();
        
        $data = $this->request->getJSON();

        // Prepare data for auth_user table
        $userData = [
            'email'      => $data->email,
            'first_name' => $data->first_name,
            'last_name'  => $data->last_name,
            'password'   => password_hash($data->password, PASSWORD_BCRYPT)
        ];

        // Insert into auth_user and get the generated ID
        if ($userModel->insert($userData)) {
            $userId = $userModel->getInsertID();

            // Prepare data for teachers table using the new user_id
            $teacherData = [
                'user_id'         => $userId,
                'university_name' => $data->university_name,
                'gender'          => $data->gender,
                'year_joined'     => $data->year_joined
            ];

            $teacherModel->insert($teacherData);

            return $this->respondCreated(['message' => 'User and Teacher registered successfully!']);
        }

        return $this->fail('Registration failed.');
    }

    // 2. Login API to generate JWT Token
    public function login()
    {
        $userModel = new AuthUserModel();
        $data = $this->request->getJSON();

        $user = $userModel->where('email', $data->email)->first();

        if ($user && password_verify($data->password, $user['password'])) {
            
            // Create the Token Payload
            $payload = [
                'iat'   => time(),
                'exp'   => time() + 3600, // Token expires in 1 hour
                'uid'   => $user['id'],
                'email' => $user['email']
            ];

            $token = JWT::encode($payload, $this->secretKey, 'HS256');

            return $this->respond([
                'message' => 'Login successful', 
                'token'   => $token
            ]);
        }

        return $this->failUnauthorized('Invalid email or password.');
    }
}