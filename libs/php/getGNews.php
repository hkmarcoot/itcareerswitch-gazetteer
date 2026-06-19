<?php

	// remove for production

	ini_set('display_errors', 'On');
	error_reporting(E_ALL);

	$executionStartTime = microtime(true);

    $apikey = '31470914059505cc3edd72d38c77d4aa';
    $url = 'https://gnews.io/api/v4/search?q=' . $_GET['searchItem'] . '&lang=en&country=gb&max=10&apikey=' . $apikey;

	$ch = curl_init();
	curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
	curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
	curl_setopt($ch, CURLOPT_URL,$url);

	$result=curl_exec($ch);

	curl_close($ch);

	$decode = json_decode($result,true);	

	$output['status']['code'] = "200";
	$output['status']['name'] = "ok";
	$output['status']['description'] = "success";
	$output['status']['returnedIn'] = intval((microtime(true) - $executionStartTime) * 1000) . " ms";
	$output['data'] = $decode['articles'];
	
	header('Content-Type: application/json; charset=UTF-8');

	echo json_encode($output); 

?>