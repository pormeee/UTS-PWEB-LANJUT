<?php
require_once __DIR__ . "/../config/db.php";

class ResepController {

    public function index() {
        global $conn;

        $result = mysqli_query($conn, "SELECT * FROM resep");
        $data = [];

        while ($row = mysqli_fetch_assoc($result)) {
            $id = $row['id'];

            $langkah = mysqli_query($conn, "SELECT deskripsi FROM langkah WHERE resep_id=$id");
            $steps = [];

            while ($l = mysqli_fetch_assoc($langkah)) {
                $steps[] = $l['deskripsi'];
            }

            $row['langkah'] = $steps;
            $data[] = $row;
        }

        echo json_encode($data);
    }

    public function store() {
        global $conn;

        $data = json_decode(file_get_contents("php://input"), true);

        require_once __DIR__ . "/../middleware/validasi.php";
        validasiResep($data);

        $nama = $data['nama'];
        $kategori = $data['kategori'];
        $kesulitan = $data['kesulitan'];

        mysqli_query($conn, "INSERT INTO resep (nama, kategori, kesulitan) 
            VALUES ('$nama', '$kategori', '$kesulitan')");

        $resep_id = mysqli_insert_id($conn);

        foreach ($data['bahan'] as $b) {
            mysqli_query($conn, "INSERT INTO bahan (resep_id, nama_bahan) VALUES ($resep_id, '$b')");
        }

        foreach ($data['langkah'] as $l) {
            mysqli_query($conn, "INSERT INTO langkah (resep_id, deskripsi) VALUES ($resep_id, '$l')");
        }

        echo json_encode(["message" => "Resep berhasil ditambahkan"]);
    }

    public function delete($id) {
    global $conn;

    mysqli_query($conn, "DELETE FROM bahan WHERE resep_id=$id");
    mysqli_query($conn, "DELETE FROM langkah WHERE resep_id=$id");
    mysqli_query($conn, "DELETE FROM resep WHERE id=$id");

    echo json_encode(["message" => "Resep dihapus"]);
    }
}