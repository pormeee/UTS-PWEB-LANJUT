<?php
function validasiResep($data) {
    if (!isset($data['bahan']) || count($data['bahan']) < 1) {
        echo json_encode(["error" => "Minimal 1 bahan"]);
        http_response_code(400);
        exit;
    }

    if (!isset($data['langkah']) || count($data['langkah']) < 1) {
        echo json_encode(["error" => "Minimal 1 langkah"]);
        http_response_code(400);
        exit;
    }
}
?>