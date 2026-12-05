<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {header("Location: index.html");exit();}
$name = trim($_POST["name"] ?? "");
$mod = $_POST["mod"] ?? "";
if ($name === "" || !in_array($mod, ["0", "1", "2", "3", "4"], true)) {die("Données invalides !");}
if (!isset($_FILES["music"]) || $_FILES["music"]["error"] !== UPLOAD_ERR_OK) {die("Erreur lors de l'upload du fichier !");}
$file = $_FILES["music"];
if ($file["size"] > 15 * 1024 * 1024) {die("Le fichier est trop volumineux !");}
$extension = strtolower(pathinfo($file["name"], PATHINFO_EXTENSION));
if ($extension !== "mp3") {die("Seuls les fichiers MP3 sont autorisés !");}
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file["tmp_name"]);
if (!in_array($mime, ["audio/mpeg", "audio/mp3"], true)) {die("Format audio invalide !");}
$moods = ["Bangers & Summer Hits","Slow & Chill Vibes","Workout Power Mix","Zen & Lofi Beats","Love Songs Forever"];
$playlist = $moods[(int)$mod];
$musicFolder = __DIR__ . "/music/";
if (!is_dir($musicFolder)) {mkdir($musicFolder, 0755, true);}
$fileName = bin2hex(random_bytes(16)) . ".mp3";
$filePath = $musicFolder . $fileName;
if (!move_uploaded_file($file["tmp_name"], $filePath)) {die("Impossible d'enregistrer le fichier !");}
$jsonFile = __DIR__ . "/music.json";
if (!file_exists($jsonFile)) {
    unlink($filePath);
    die("Le fichier music.json est introuvable !");
}
$handle = fopen($jsonFile, "c+");
if (!$handle) {
    unlink($filePath);
    die("Impossible d'ouvrir music.json !");
}
if (!flock($handle, LOCK_EX)) {
    fclose($handle);
    unlink($filePath);
    die("Impossible de verrouiller music.json !");
}
$content = stream_get_contents($handle);
$playlists = json_decode($content, true);
if (!is_array($playlists)) {
    flock($handle, LOCK_UN);
    fclose($handle);
    unlink($filePath);
    die("Le contenu de music.json est invalide !");
}
if (!isset($playlists[$playlist]) || !is_array($playlists[$playlist])) {$playlists[$playlist] = [];}
$song = ["name" => $name,"file" => "music/" . $fileName];
$playlists[$playlist][] = $song;
$newContent = json_encode($playlists,JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
rewind($handle);
ftruncate($handle, 0);
$written = fwrite($handle, $newContent);
if ($written === false || $written !== strlen($newContent)) {
    flock($handle, LOCK_UN);
    fclose($handle);
    unlink($filePath);
    die("Erreur lors de l'enregistrement dans music.json !");
}
fflush($handle);
flock($handle, LOCK_UN);
fclose($handle);
header("Location: index.html");
exit();
?>