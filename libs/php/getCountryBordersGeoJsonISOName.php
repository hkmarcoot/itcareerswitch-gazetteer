<?php

	ini_set('display_errors', 'On');
	error_reporting(E_ALL);

	$executionStartTime = microtime(true);

    $url='../../data/countryBorders.geo.json';

    $json = file_get_contents($url);


	$arr = json_decode($json,true);	

    foreach($arr['features'] as $feature){
        $output['data'][] = [$feature['properties']['iso_a2'], $feature['properties']['name']];
    }

    // Sort by name
    usort($output['data'], function ($item1, $item2) {
        return $item1[1] <=> $item2[1];
    });

	// $output['status']['code'] = "200";
	// $output['status']['name'] = "ok";
	$output['status']['description'] = "success";
	$output['status']['returnedIn'] = intval((microtime(true) - $executionStartTime) * 1000) . " ms";
	// $output['data'] = $decode['features'];
	
	header('Content-Type: application/json; charset=UTF-8');

	echo json_encode($output); 

?>