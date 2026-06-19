<?php
$app_id='4f06668122794d49ac75333d889e05d6';
$oxr_url="https://openexchangerates.org/api/latest.json?app_id=" . $app_id;

// Open CURL session
$ch = curl_init($oxr_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);

// Get the data
$json = curl_exec($ch);
curl_close($ch);

// Convert JSON to array
$data = json_decode($json, true);

$rate = $data['rates'];

header('Content-Type: application/json; charset=UTF-8');

echo json_encode($rate);
?>