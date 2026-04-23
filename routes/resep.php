<?php
require_once __DIR__ . "/../controllers/ResepController.php";

$controller = new ResepController();
$method = $_SERVER['REQUEST_METHOD'];
$request = $_SERVER['REQUEST_URI'];

if ($method === 'GET') {
    $controller->index();
}

elseif ($method === 'POST' && strpos($request, 'delete') !== false) {
    $id = $_GET['id'] ?? null;

    if ($id) {
        $controller->delete($id);
    } else {
        echo json_encode(["error" => "ID tidak ada"]);
    }
}

elseif ($method === 'POST') {
    $controller->store();
}