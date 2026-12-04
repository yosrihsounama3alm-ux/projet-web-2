<?php

if (isset($_FILES['music'])) {

    $file = $_FILES['music'];
    $name = $_POST["name"];
    $mod=$_POST["mod"];
    $destination = "music/" .$mod."-". $name . "mp3";
    if (move_uploaded_file($file['tmp_name'], $destination)) {
        header("Location: index.html");
        exit();
    } else {
        echo "Erreur lors de l'upload";
    }
}

?>